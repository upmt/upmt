import { defineStore } from 'pinia'
import { useRepo } from 'pinia-orm'
import axios from 'axios'
import Analysis from './models/analysis'
import Annotation from './models/annotation'
import BaseModel from './models/basemodel'
import Descriptem from './models/descriptem'
import DetachedSynchronicModel from './models/detachedsynchronicmodel'
import Interview from './models/interview'
import Justification from './models/justification'
import ModelFolder from './models/modelfolder'
import Moment from './models/moment'
import Project from './models/project'
import SpecificSynchronicCategory from './models/specificsynchroniccategory'
import SpecificSynchronicModel from './models/specificsynchronicmodel'
import GenericDiachronicCategory from './models/genericdiachroniccategory'
import DiachronicAssociation from './models/diachronicassociation'
import { stringToId, groupBy, stripFields } from './util'
import { isStoredProject, getStoredProjectData } from './storage'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from './plugins/piniaHistory'

/* From https://grrr.tech/posts/2021/typescript-partial/
 * This should be put in some common module.
 */
type Subset<K> = {
    [attr in keyof K]?: K[attr] extends object
        ? Subset<K[attr]>
        : K[attr] extends object | null
        ? Subset<K[attr]> | null
        : K[attr] extends object | null | undefined
        ? Subset<K[attr]> | null | undefined
        : K[attr]
}

export type GenericCategory = {
  name: string,
  projectId: string,
  isRoot: boolean,
  errors?: string[],
  children?: GenericCategory[],
  color: string,
  instances: SpecificSynchronicCategory[],
  childrenNames: Set<string>,
  abstractionType: string
}
export type ContainerInfo = {
  momentId: string,
  detachedModelId: string,
  specificSynchronicModelId: string,
  parentId: string,
  active: boolean
}
export type GraphInfo = {
  categories: GenericCategory[],
  byName: Record<string, GenericCategory>,
  instanceIdToContainerInfo: Record<string, ContainerInfo>,
  errorCount: number,
  specificSynchronicCategoryPath: (ssc: SpecificSynchronicCategory) => SpecificSynchronicCategory[]
}

export type Note = {
    text: string,
    element: BaseModel,
    elementType: string,
    icon: string,
    tooltip: string
  }


/* Should find how to dynamically inject typescript definitions here:
const repo = Object.fromEntries([
  Analysis,
  Annotation,
  Descriptem,
  Interview,
  Justification,
  ModelFolder,
  Moment,
  Project,
].map(c => [c.entity, useRepo(c)]))
 */
const repo = {
  Analysis:         useRepo(Analysis),
  Annotation:       useRepo(Annotation),
  Descriptem:       useRepo(Descriptem),
  DetachedSynchronicModel: useRepo(DetachedSynchronicModel),
  Interview:        useRepo(Interview),
  Justification:    useRepo(Justification),
  ModelFolder:      useRepo(ModelFolder),
  Moment:           useRepo(Moment),
  Project:          useRepo(Project),
  SpecificSynchronicCategory: useRepo(SpecificSynchronicCategory),
  SpecificSynchronicModel: useRepo(SpecificSynchronicModel),
  GenericDiachronicCategory: useRepo(GenericDiachronicCategory),
  DiachronicAssociation: useRepo(DiachronicAssociation),
}

// For updateElement, only the entity name seems to be easily available.
// Augment the repo object with entity name for every entity
const repoValues = Object.values(repo).map(r => {
        const model = r.getModel && r.getModel()
        if (model) {
             const entity: string = model.$entity()
             return [entity, r] as [ string, any ]
        }
        return null
    }).filter(v => v !== null)
const repoByEntity = Object.fromEntries(repoValues)

type TextSelection = {
  startIndex: number,
  endIndex: number,
  interviewId: string
}

export const useProjectStore = defineStore('projectStore', () => {
  function getAllProjects (): Project[] {
    // Beware
    // https://pinia-orm.codedredd.de/guide/repository/retrieving-data#retrieving-models
      // this does not process relations (i.e. withAll will not work)
    return repo.Project.orderBy('modified', 'desc').get()
  }

  function isProjectLoaded (id: string): boolean {
    return repo.Project.find(id) !== null
  }

  // Return the project and just the first level of child information
  function getProject (id: string | null): Project | null {
    if (! id)
      return null
    return repo.Project
      .with('modelfolder')
      .with('detachedmodels')
      .with('interviews')
      .find(id)
  }

  function updateProject (identifier: string, values: object) {
    repo.Project.where('id', identifier).update(values)
  }

  // Return the project and its children with their information.  It
  // is not meant to get the full recursive structure (esp. the
  // moments) - the hydrateProject() method is used afterwards.
  function getFullProject (id: string): Project | null {
    return repo.Project
      .with('modelfolder')
      .with('detachedmodels',
        query => query.with('proxy', qp => qp.with('categories'))
      )
      .with('interviews',
        query => query
          .with('annotations')
          .with('analysis',
            qa => qa.with('rootMoment',
              qrm => qrm.with('children',
                qm => qm.orderBy('childIndex')
              )
            )
          )
      )
      .find(id)
  }

  function getProjectByName (name: string): Project | null {
    return repo.Project.where('name', name).first()
  }

  function getFolder (id: string): ModelFolder | null {
    return repo.ModelFolder
      // .with('categorymodels', (query) => { query.with('properties') })
      // .with('momentmodels')
      .with('folders', (query) => { query.withAll() })
      .with('genericdiachroniccategories')
      .find(id)
  }

  function getRepo () {
      return repo
  }

  /* Getter methods for elements.
    Since we are  using the Pinia store through the PiniaORM, each element type has its own repository/store.

    To preserve reactivity of attributes, we need to get a reference
    to the element directly from the store, from its id.
    This also allows us to control the items that must be fetched along ("with").
     */
  function getAnalysis (id: string) {
    return repo.Analysis.with('rootMoment', (query) => query.with('children', (q) => q.orderBy('childIndex'))).find(id)
  }

  function getDescriptem (id: string) {
    return repo.Descriptem
      .with('justification',
        query => query.with('parent'))
      .with('interview')
      .find(id)
  }

  function getAnnotation (id: string) {
    return repo.Annotation.with('interview').find(id)
  }

  function getInterview (id: string) {
      return repo.Interview.with('annotations').with('analysis').find(id)
  }

  function getInterviewByMoment (momentId: string) {
      const moment = repo.Moment.find(momentId)
      if (moment) {
          return getInterview(moment.interviewId)
      } else {
          return null
      }
  }

  function getInterviewsByProject (projectId: string) {
    return repo.Interview
      .with('annotations')
      .with('analysis')
      .where('projectId', projectId)
      .get()
  }

  function getJustification (id: string) {
    return repo.Justification
      .with('descriptems', qd => qd.orderBy('startIndex'))
      .find(id)
  }

  function getMoment (id: string) {
    return repo.Moment
      .with('children', (q) => q.orderBy('childIndex'))
      .with('justification', (query) => query.with('descriptems',
        qd => qd.orderBy('startIndex')
      ))
      .with('specificsynchronicmodel', (query) => query.with('categories',
        (qc) => qc.with('justification',
          (qj) => qj.with('descriptems', qd => qd.orderBy('startIndex'))
        )))
      .with('genericdiachroniccategories', (qd) => qd.with('parent'))
      .find(id)
  }

  function getMoments (ids: string[]) {
    /* Warning: for efficiency, there is no dereferencing of linked entities apart from specificsynchronicmodel */
    return repo.Moment.whereId(ids).with('specificsynchronicmodel').get()
  }

  function getMomentsByPrefix (projectId: string, prefix: string) {
    const lower = prefix.toLowerCase()
    return repo.Moment
      .where('projectId', projectId)
      .where('name', (name) => name.toLowerCase().startsWith(lower))
      .get()
  }

  function getMomentsByName (projectId: string, name: string) {
    return repo.Moment
      .with('parent')
      .with('justification', (query) => query.with('descriptems', qd => qd.orderBy('startIndex')))
      .where('projectId', projectId)
      .where('name', name)
      .get()
  }

  function getMomentsByInterview (projectId: string, interviewId: string) {
    return repo.Moment
      .with('specificsynchronicmodel')
      .where('projectId', projectId)
      .where('interviewId', interviewId)
      .get()
  }

  function getMomentsByProject (projectId: string): Moment[] {
    return repo.Moment
      .where('projectId', projectId)
      .get()
  }

  function createDetachedModel(projectId: string, name: string = "Detached model"): DetachedSynchronicModel {
    // create detached model
    const detachedModel = repo.DetachedSynchronicModel.save({ name, projectId, proxy: { name }})
    return detachedModel
  }

  function getDetachedModels(projectId: string): DetachedSynchronicModel[] {
    const detachedModels = repo.DetachedSynchronicModel
      .where('projectId', projectId)
      .with('proxy')
      .get()
    return detachedModels
  }

  function getDetachedModel(projectId: string, modelId: string): DetachedSynchronicModel | null {
    // get or create detached model
    const detachedModel = repo.DetachedSynchronicModel
      .where('projectId', projectId)
      .where('id', modelId)
      .with('proxy')
      .first()

    return detachedModel
  }

  function deleteDetachedModel (modelId: string) {
    const history = useHistory()
    history.beginTransaction(`Delete detached model ${modelId}`)
    repo.DetachedSynchronicModel
      .where('id', modelId)
      .delete()
    history.commitTransaction()
  }

  function getNotes (projectId: string): Note[] {
    // Return a list of all notes that exist in the document
    const ssc_notes = repo.SpecificSynchronicCategory
      .where('projectId', projectId)
      .whereNotIn('note', [ '' ])
      .get()
      .map((category: any) => {
          return {
            text: category.note,
            element: category,
            elementType: 'specificsynchroniccategory',
            icon: 'mdi-alpha-s-box-outline',
            tooltip: `Category ${category.name}`
          } as Note
    })

    const moments = repo.Moment
      .where('projectId', projectId)
      .whereNotIn('note', [ '' ])
      .get()
    const momentId2interview = Object.fromEntries(moments.map(moment => [ moment.id, repo.Interview.find(moment.interviewId) ]))
    const moment_notes = moments
      .map((moment: any) => {
          const interview = momentId2interview[moment.id]
          return {
            text: moment.note,
            element: moment,
            elementType: 'moment',
            icon: 'mdi-alpha-d-box-outline',
            tooltip: `Moment ${moment.name} - Interview ${interview?.name}`
          } as Note
      })

    const interview_notes = repo.Interview
      .where('projectId', projectId)
      .whereNotIn('note', [ '' ])
      .get()
      .map((interview: any) => {
          return {
            text: interview.note,
            element: interview,
            elementType: 'interview',
            icon: 'mdi-comment-text-outline',
            tooltip: `Interview ${interview.label}`
          } as Note
    })

    const synchronicmodel_notes = repo.SpecificSynchronicModel
      .where('projectId', projectId)
      .whereNotIn('note', [ '' ])
      .get()
      .map((model: any) => {
          return {
            text: model.note,
            element: model,
            elementType: 'specificsynchronicmodel',
            icon: 'mdi-graph-outline',
            tooltip: `Synchronic Model ${model.name}`
          } as Note
    })

    const project_notes = []
    const project = getProject(projectId)
    if (project && project.note) {
      project_notes.push({
        text: project.note,
        element: project,
        elementType: 'project',
        icon: 'mdi-semantic-web',
        tooltip: `Project ${project.name}`
      } as Note)
    }

    return [
      ...ssc_notes,
      ...moment_notes,
      ...interview_notes,
      ...synchronicmodel_notes,
      ...project_notes
    ]
  }

  function getSpecificSynchronicCategory (id: string) {
    return repo.SpecificSynchronicCategory
      .with('parent')
      .with('children')
      .with('justification', (query) => query.with('descriptems', qd => qd.orderBy('startIndex')))
      .find(id)
  }

  function getSpecificSynchronicCategoriesByName (projectId: string, name: string) {
    return repo.SpecificSynchronicCategory
      .with('children')
      .with('parent')
      .with('justification', (query) => query.with('descriptems', qd => qd.orderBy('startIndex')))
      .where('projectId', projectId)
      .where('name', name)
      .get()
  }

  function getSpecificSynchronicCategoriesByProject (projectId: string) {
    return repo.SpecificSynchronicCategory
      .with('children')
      .with('parent')
      .with('model', (query) => query.with('moment'))
      .with('justification', (query) => query.with('descriptems',
        qd => qd.orderBy('startIndex').with('interview')))
      .where('projectId', projectId)
      .get()
  }

  function getSpecificSynchronicCategoryChildren (sscId: string): SpecificSynchronicCategory[] {
    /* Recursively get SSC children */
    const ssc = getSpecificSynchronicCategory(sscId)
    if (ssc !== null) {
      const children = [
        ...ssc.children,
        ...ssc.children.map(child => getSpecificSynchronicCategoryChildren(child.id)).flat()
      ]
      return children
    } else {
      return []
    }
  }
  function getSpecificSynchronicCategoriesByModel (modelId: string) {
    if (modelId) {
      const roots = repo.SpecificSynchronicCategory
        .with('children')
        .with('parent')
        .where('specificsynchronicmodelId', modelId)
        .get()

      const nodes = [
        ...roots,
        ...roots.map(child => getSpecificSynchronicCategoryChildren(child.id)).flat()
      ]

      return nodes
    } else {
      return []
    }
  }

  function getSpecificSynchronicCategoryNamesByPrefix (projectId: string, prefix: string) {
    const lower = prefix.toLowerCase()
    const categories = repo.SpecificSynchronicCategory
      .where('projectId', projectId)
      .where('name', (name) => name.toLowerCase().startsWith(lower))
      .get()
    const names = [ ...new Set(categories.map(c => c.name)) ]
    return names
  }

  function getSpecificSynchronicModel (id: string | null) {
    if (id) {
      return repo.SpecificSynchronicModel
        .with('categories', (qc) => qc.with('children')
          .with('justification',
            (qj) => qj.with('descriptems', qd => qd.orderBy('startIndex'))))
        .with('moment')
        .find(id)
    } else {
      return null
    }
  }

  function getSpecificSynchronicModels (projectId: string) {
    if (projectId) {
      return repo.SpecificSynchronicModel
        .where('projectId', projectId)
        .with('categories')
        .with('moment')
        .get()
    } else {
      return []
    }
  }

  function getGenericDiachronicCategory (id: string) {
    return repo.GenericDiachronicCategory
      .with('children')
      .with('folder')
      .with('moments')
      .with('parent')
      .find(id)
  }

  function getGenericDiachronicCategories (projectId: string) {
    if (projectId) {
      return repo.GenericDiachronicCategory
        .where('projectId', projectId)
        .get()
    } else {
      return []
    }
  }

  function getInterviewAnnotations (interviewId: string) {
    // Return the annotations defined on a specific interview
    return repo.Annotation.where('interviewId', interviewId).with('interview').get()
  }

  function getJustificationParent (parentId: string) {
    // Parent can be either SpecificSynchronicCategory or Moment
    const parent: Moment | SpecificSynchronicCategory | null = (getMoment(parentId)
      ??  getSpecificSynchronicCategory(parentId)
    )
    return parent
  }

  function getDescriptemsByInterview (interviewId: string) {
    // Return the descriptems defined on a specific interview
    return repo.Descriptem.where('interviewId', interviewId).with('interview').get()
  }

  function getDescriptemsByProject (projectId: string) {
    const descriptems = repo.Descriptem.where('projectId', projectId).with('interview').with('justification').get()
    // We want to have the parent information. This could be made more
    // efficient (fetch all moment/ssc with ids, then enrich from
    // there)
    descriptems.forEach(descriptem => Object.assign(descriptem,
      getJustificationParent(descriptem.justification?.parentId ?? "")?.asContext ?? {}))
    // We now have descriptems extended with moment/specificsynchroniccategory attributes
    return descriptems
  }

  /**
   * Clear Pinia store from all elements related to project
   */
  function clearProjectData (projectId: string) {
    Object.values(repo).forEach(r => (r as any).where('projectId', projectId).delete())
  }
  function clearTextAttributeFromAnnotations(annotations: any[]) {
    annotations.forEach(annotation => {
      delete annotation.text
    })
  }

  // Recursively reset descriptem's interviewId for SpecificSynchronicCategory elements
  function fixCategoryDescriptems (category: SpecificSynchronicCategory, interviewId: string) {
    (category.justification?.descriptems || []).forEach(descriptem => descriptem.interviewId = interviewId);
    (category.children || []).forEach(child => fixCategoryDescriptems(child, interviewId));
    category.interviewId = interviewId
    // For some reason the serialization contains a "parent" item with
    // a copy of the parent element, which messes things up on
    // reload. Remove the parent element (since we are building the
    // category from the parent, pinia-orm will rebuild this relation
    // anyway)
    category.parent = null
  }

  // Make sure all childIndexes are appropriately set
  // And set the interviewId property for each element that uses it (moment, specificsynchroniccategory)
  function fixChildIndexAndInterview (moment: Moment, interviewId: string) {
    moment.interviewId = interviewId;

    // For every moment: we want to also fix interviewId reference for all descriptems,
    // and also for descriptems of specificsynchroniccategory elements (which we need to go through recursively)
    (moment.justification?.descriptems || [] as Descriptem[]).forEach(descriptem => descriptem.interviewId = interviewId);
    (moment.specificsynchronicmodel?.categories || []).forEach(category => fixCategoryDescriptems(category, interviewId));
    if (Array.isArray(moment.children) && moment.children.length > 0) {
        moment.children
        // Sort along possible existing childIndex info
            .sort((m1: any, m2: any) => (m1.childIndex ?? 0) - (m2.childIndex ?? 0))
            .forEach((child: any, index: number) => {
                child.childIndex = index
                // Recursively handle structure
                fixChildIndexAndInterview(child, interviewId)
            })
    }
  }

  // Recursively backup or restore GDC ids for a given ModelFolder
  // backup: copy id/parentId to _id/_parentId so that it is preserved
  // restore: copy _id/_parentId to id/parentId to get the information back
  // Return a Set of original_id in backup mode
  // Note: we process JSON data here, not ORM model
  function backupOrRestoreGenericDiachronicCategoriesIds (
    folder: any,
    mode: string = 'backup',
    transform: (arg0: string) => string = (s) => s) {
    const idSet = new Set()

    if (! folder.genericdiachroniccategories) {
      return idSet
    }

    // genericdiachroniccategories is a flat list of items
    for (const category of folder.genericdiachroniccategories) {
      if (mode == 'restore') {
        category.id = transform(category._id)
        category.parentId = transform(category._parentId)
      } else {
        // Default is backup
        category._id = category.id
        idSet.add(category.id)
        category._parentId = category.parentId
      }
    }
    // Recursively process folders
    for (const child of folder.folders) {
      for (const id of backupOrRestoreGenericDiachronicCategoriesIds(child, mode, transform)) {
        idSet.add(id)
      }
    }
    return idSet
  }

  function backupGDCReferences (moment: any) {
    // Copy the GDC references to a temporary genericcategoryIds list
    if (moment.genericdiachroniccategories) {
      moment.genericdiachroniccategoryIds = moment.genericdiachroniccategories.map((gdc: any) => gdc.id)
      delete moment.genericdiachroniccategories
    }
    for (const child of moment.children) {
      backupGDCReferences(child)
    }
  }

  function restoreGDCReferences (moment: any, transform: (arg0: string) => string = (s) => s) {
    // Restore the GDC references from the temporary
    // genericcategoryIds list to the genericcategories list,
    // transforming ids
    if (moment.genericdiachroniccategoryIds) {
      moment.genericdiachroniccategories = moment.genericdiachroniccategoryIds.map((gdcId: string) => ({ id: transform(gdcId) }))
      delete moment.genericdiachroniccategoryIds
    }
    for (const child of moment.children) {
      restoreGDCReferences(child, transform)
    }
  }

  /**
   * Strip the given data from ids so that they get restored correctly upon load
   * Caution: the project id itself will be removed
   */
  function stripProjectData (data: any) {
    return stripFields(data,
      [ 'id', 'projectId', 'ownerId', 'parentId',
        'momentId', 'detachedModelId', 'specificsynchronicmodelId',
        'interviewId', 'analysisId', 'justificationId', 'modelfolderId' ])
  }

  /**
   * Import a data structure (read from a JSON object)
   */
  function importProject (data: any, url: string, clear: boolean = true) {
    let out
    // FIXME: use data.version info
    if ('modelfolder' in data) {
      // New style

      const history = useHistory()

      history.beginTransaction('Project load')
      // Clear project data before loading
      if (clear) {
        clearProjectData(data.id)
      }

      // Configure pinia-orm context so that projectId is correctly set.
      // Remove the ids so that if we load twice the same dataset, it does not mess with existing elements.
      // WARNING: since we strip id from interviews, then descriptems's interviewId  become invalid and we need to restore them

      // WARNING: genericcategories are defined in modelfolder, then
      // referenced in moments. But since we strip ids, we lose all
      // associations. We need to preserve the ids, before stripping,
      // so that we can restore the links afterwards
      const GDCIdSet = backupOrRestoreGenericDiachronicCategoriesIds(data.modelfolder)
      for (const interview of data.interviews) {
        backupGDCReferences(interview.analysis.rootMoment)
      }

      const projectId = data.id
      data = stripProjectData(data)
      // Restore projectId
      data.id = projectId

      // Generate new ids for all GDC ids
      const GDCIdMap = new Map()
      for (const id of GDCIdSet) {
        GDCIdMap.set(id, crypto.randomUUID())
      }

      // Restore ids for generic categories
      backupOrRestoreGenericDiachronicCategoriesIds(data.modelfolder, 'restore', (id) => GDCIdMap.get(id))
      // Restore GDCIds in moments
      for (const interview of data.interviews) {
        restoreGDCReferences(interview.analysis.rootMoment, (id) => GDCIdMap.get(id))
      }

      // v2 models had a .genericmodels that has been renamed to .detachedmodels
      if (data.genericmodels && data.detachedmodels === undefined) {
        data.detachedmodels = data.genericmodels
        delete data.genericmodels
      }

      // - fix wrongly initialized childIndex for Moments
      // - remove text attribute from annotations
      // - reset interviewId
      for (const interview of data.interviews) {
        // Generate a unique interview id - so that we are sure we
        // will not conflict with possibly existing data
        interview.id = crypto.randomUUID()
        fixChildIndexAndInterview(interview.analysis.rootMoment, interview.id)
        clearTextAttributeFromAnnotations(interview.annotations)
      }
      if (data.detachedmodels === undefined) {
        data.detachedmodels = []
      }
      for (const model of data.detachedmodels) {
        // Fix the detachedmodel proxies
        (model.proxy?.categories || []).forEach((category: SpecificSynchronicCategory) => fixCategoryDescriptems(category, ""));
      }

      console.log("Loaded", data, " from ", url)
      // The currentProjectId is used when loading to properly
      // initialize the property when instanciating model elements
      const istore = useInterfaceStore()
      istore.setCurrentProjectId(data.id)

      out = repo.Project.save(data as Project)
      history.commitTransaction()

      // Clear history, it makes no sense to have the ProjectLoad item on the Undo stack
      history.clearHistory()

      // We must remap models
    } else {
      // Old upmt files
      console.log("Unhandled old data")
      return null
    }
    console.log("Imported", { project: out, url, clear })
    return out
  }

  /**
   * Load a project file from a URL
   *
   * Note that this is an async function
   */
  function loadProject (url: string) {
    return axios.get(url).then((response) => {
      if (response.headers['content-type'] == 'text/html') {
        console.log(`Invalid data (text/html) from ${url}`)
        return null
      } else {
        // Invalid data but the dev server returns a 200
        const p = importProject(response.data, url)
        return p
      }
    })
  }

  /**
   * Load a project file from the ZenFS managed storage space
   * In this case, we only specify the id
   *
   * If filename is specified, then the project  is loaded from the given filename
   *
   * This is a synchronous function.
   */
  function loadStoredProject (id: string, filename: string = "") {
    const data = getStoredProjectData(id, filename)
    if (data) {
      const p = importProject(data, data.filename)
      return p
    }
  }

  function activateProject (projectId: string) {
      if (! isProjectLoaded(projectId)) {
        // Load the project
        const p = loadStoredProject(projectId)
        // This is already done in the importProject called by loadStoredProject
        // but let's be explicit
        const istore = useInterfaceStore()
        istore.setCurrentProjectId(projectId)
        istore.setModified(false)
        return p
      } else {
        return getProject(projectId)
      }
  }

  function createProject (projectData: Subset<Project>) {
    if (! projectData.id) {
      // Generate an id from the name
      let id = stringToId(projectData.name || "project")
      // If an existing project with the same id exists, add a suffix
      while (isStoredProject(id)) {
        id = id + "_new"
      }
      projectData.id = id
    }
    if (! projectData.filename) {
      projectData.filename = `${projectData.id}.upmt`
    }
    repo.Project.save(projectData)
    const istore = useInterfaceStore()
    istore.setCurrentProjectId(projectData.id)
  }

  /*
   * Hydrate functions - they are used to hydrate recursive structures
   */
  const hydrateFolder = (id: string) => {
    const folder = getFolder(id)
    if (folder) {
      // folder.categorymodels = folder.categorymodels.map(cm => getCategoryModel(cm.id) as CategoryModel)
      // folder.momentmodels = folder.momentmodels.map(mm => getMomentModel(mm.id))
      folder.folders = folder.folders.map(f => hydrateFolder(f.id) as ModelFolder)
    }
    return folder
  }

  const hydrateSpecificSynchronicCategory = (id: string) => {
    const ssc = getSpecificSynchronicCategory(id)
    // justification is already hydrate by the getSpecificSynchronicCategory method
    if (ssc) {
      ssc.children = ssc.children.map(c => hydrateSpecificSynchronicCategory(c.id) as SpecificSynchronicCategory)
    }
    return ssc
  }

  const hydrateSpecificSynchronicModel = (model: SpecificSynchronicModel | null) => {
    if (model) {
      model.categories = model.categories.map(c => hydrateSpecificSynchronicCategory(c.id) as SpecificSynchronicCategory)
    }
  }

  const hydrateMoment = (id: string) => {
    const moment = getMoment(id)
    if (moment) {
      moment.children = moment.children.map(m => hydrateMoment(m.id) as Moment)
      hydrateSpecificSynchronicModel(moment.specificsynchronicmodel)
    }
    return moment
  }

  /**
   * Return a project structure with all relationships hydrated
   */
  function hydrateProject (id: string): any {
    const project = { ...getFullProject(id) }
    /* Go through all related elements and fetch them */
    console.log("Export project", project)

    for (const detachedmodel of (project.detachedmodels ?? [])) {
      hydrateSpecificSynchronicModel(detachedmodel.proxy)
    }

    if (project.modelfolder) {
      project.modelfolder = hydrateFolder(project.modelfolder.id) as ModelFolder
    }
    project.interviews?.forEach((interview: Interview) => {
      const analysis = interview.analysis
      if (analysis) {
        analysis.rootMoment = hydrateMoment(interview.analysis.rootMoment.id) as Moment
      }
    })
    // The project structure hold references to model objects, that
    // define toJSON() methods.  When stringifying the structure, the
    // methods would be called, which may corrupt the data structure
    // (since we hydrated everything).

    // Use the structuredClone method to copy the primitives values
    // while skipping the functions (such as toJSON).
    if (structuredClone) {
      return structuredClone(project)
    } else {
      console.error("structuredClone is not available - cannot properly clone the object structure")
      return project
    }
  }

  /**
   * Return a project structure with all relationships hydrated, and all *Id attributes stripped
   * so that it can be imported without overwriting existing elements
   * Preserve the project id
   *
   * Warning: this will currently mess the genericdiachroniccategories
   * relations in moments, since we need their id to properly identify
   * them.
   */
  function hydrateAndStripProject (projectId: string): any {
    const data = stripProjectData(hydrateProject(projectId))
    // Restore the project id
    data.id = projectId
    return data
  }

  function updateElement (element: BaseModel, values: object) {
    repoByEntity[element.$entity()].where('id', (element.id as any)).update(values)
  }

  function updateInterview (identifier: string, values: object) {
    repo.Interview.where('id', identifier).update(values)
  }

  function updateMoment (identifier: string, values: object) {
    repo.Moment.where('id', identifier).update(values)
  }

  function updateMomentColor (identifier: string, color: string) {
    if (color == '#ffffff') {
      color = ''
    }
    repo.Moment.where('id', identifier).update({ color })
  }

  function updateSpecificSynchronicCategory (identifier: string, values: object) {
    repo.SpecificSynchronicCategory.where('id', identifier).update(values)
  }

  function updateSynchronicCategoryColor (projectId: string | undefined, name: string | undefined, color: string) {
    if (projectId && name) {
      repo.SpecificSynchronicCategory.where('projectId', projectId).where('name', name).update({ color })
    }
  }

  function updateGenericDiachronicCategory (categoryId: string, values: object) {
    repo.GenericDiachronicCategory.where('id', categoryId).update(values)
  }

  function doRecursiveUpdateMoment (identifier: string, values: object) {
    // This is the internal version, where we are sure that a transaction has been started
    updateMoment(identifier, values)
    // Recursively call method on children
    repo.Moment.where('parentId', identifier).get().forEach(moment => doRecursiveUpdateMoment(moment.id, values))
  }

  function recursiveUpdateMoment (identifier: string, values: object) {
    const history = useHistory()
    history.beginTransaction(`Recursive update moment ${identifier}`)
    doRecursiveUpdateMoment(identifier, values)
    history.commitTransaction()
  }

  function updateModelFolder (identifier: string, values: object) {
    repo.ModelFolder.where('id', identifier).update(values)
  }

  function updateDescriptem (identifier: string, values: object) {
    repo.Descriptem.where('id', identifier).update(values)
  }

  function addAnnotation (textselection: TextSelection, color = '') {
    console.log("addAnnotation", color, textselection)
    repo.Annotation.save({ ...textselection, color })
  }

  function addMoment (name: string,
    referenceMomentId: string,
    where = "", // before, after, or in:<moment-id> for inside
    textselection: TextSelection | null = null) {
      console.log("addMoment", name, where, referenceMomentId, "with", textselection)
      const referenceMoment = getMoment(referenceMomentId)
      let destination = referenceMoment
      let childIndex = 0

      if (where.startsWith('in:')) {
        destination = getMoment(where.slice(3))
      } else if (referenceMoment && (where === 'before' || where === 'after')) {
        // If we insert before or after the reference, then destination is really the parent
        // We re-fetch it so that we get children with indexes too
        if (where === 'before') {
          destination = getMoment(referenceMoment.parentId)
          childIndex = referenceMoment.childIndex
        } else if (where === 'after') {
          // after
          destination = getMoment(referenceMoment.parentId)
          childIndex = referenceMoment.childIndex + 1
        }
      }
      if (referenceMoment && destination) {
        // textselection can have the "text" attribute, which is not
        // part of the Descriptem fields. Explicitly select
        // adequate fields.
        const descriptems = textselection?.interviewId ? [ {
          startIndex: textselection.startIndex,
          endIndex: textselection.endIndex,
          interviewId: textselection.interviewId
        } ] : []
        const data = {
          name,
          parentId: destination.id,
          childIndex,
          interviewId: referenceMoment.interviewId,
          isExpanded: true,
          specificsynchronicmodel: repo.SpecificSynchronicModel.make({
            name: "Initial",
            categories: []
          }),
          justification: {
            name: "",
            descriptems
          }
        }
        // In all cases, update child moment indexes
        // Make a copy of children array
        const children = [ ...destination.children ]
        const history = useHistory()
        history.beginTransaction(`Create moment`)
        repo.Moment.save(data)
        // Items before childIndex are the same. Renumber next ones.
        children.slice(childIndex).forEach(moment => {
          updateMoment(moment.id, { childIndex: moment.childIndex + 1 })
        })
        history.commitTransaction()
    }
  }

  function addGenericDiachronicCategory (name: string, modelFolder: ModelFolder) {
    const history = useHistory()
    history.beginTransaction(`Add GenericDiachronicCategory ${name}`)
    const data = {
      name,
      folder: modelFolder
    }
    const gdc = repo.GenericDiachronicCategory.save(data)
    history.commitTransaction()
    return gdc
  }

  function addGenericDiachronicSubcategory (name: string, parent: GenericDiachronicCategory) {
    const history = useHistory()
    history.beginTransaction(`Add GenericDiachronicCategory ${name}`)
    const data = {
      name,
      parent,
      folder: parent.folder
    }
    const gdc = repo.GenericDiachronicCategory.save(data)
    history.commitTransaction()
    return gdc
  }

  function addGenericDiachronicCategoryToMoment (categoryId: string, momentId: string) {
    const history = useHistory()
    history.beginTransaction(`Add GenericDiachronicCategory ${categoryId} to moment ${momentId}`)
    repo.Moment.save({
      id: momentId,
      genericdiachroniccategories: [
        {
          id: categoryId
        }
      ]
    })
    history.commitTransaction()
  }

  function removeGenericDiachronicCategory (categoryId: string, momentId: string) {
    const history = useHistory()
    history.beginTransaction(`Remove Generic Diachronic Category ${categoryId} from moment ${momentId}`)
    repo.DiachronicAssociation
      .where('genericDiachronicCategoryId', categoryId as any)
      .where('momentId', momentId as any)
      .delete()
    history.commitTransaction()
  }

  function moveMoment (sourceMomentId: string, referenceMomentId: string, where = "") {
    // Empty sourceId. Can be from New Moment button to create a new moment.
    const source = getMoment(sourceMomentId)
    const reference = getMoment(referenceMomentId)
    let parent = reference

    if (source && reference) {
      console.log(`Trying to move ${source.name} [${sourceMomentId}] ${where || 'to'} ${reference.name} [${referenceMomentId}]`)
      let childIndex = 0

      if (where.startsWith('in:')) {
        parent = getMoment(where.slice(3))
      } else if (where === 'before') {
        parent = getMoment(reference.parentId)
        childIndex = reference.childIndex
      } else if (where === 'after') {
        parent = getMoment(reference.parentId)
        childIndex = reference.childIndex + 1
      }
      if (parent) {
        const children = [ ...parent.children ]
        // originalIndex of the element
        const originalIndex = children.findIndex(moment => moment.id == sourceMomentId)
        const sourceData = source.toJSON(true)
        const data = {
          ...sourceData,
          id: sourceMomentId,
          parentId: parent.id,
          childIndex
        }
        const history = useHistory()
        history.beginTransaction(`Move moment ${source.name} (${sourceMomentId})`)
        // The "as any as Moment" is necessary because save may return (not here) an array.
        const newMoment = repo.Moment.save(data) as any as Moment
        // Insert the newMoment in the appropriate place
        children.splice(childIndex, 0, newMoment)
        // Remove its previous version if it was there
        if (originalIndex > -1) {
          children.splice(originalIndex, 1)
        }
        // console.log("New children")
        // console.table(children, [ 'name', 'childIndex' ])
        // We now have a fixed children array. Update the stored childIndex information
        children.forEach( (moment, index) => {
          if (moment.childIndex != index) {
            updateMoment(moment.id, { childIndex: index })
          }
        })
        history.commitTransaction()
      } else {
          console.error("Strange error - parent", parent, " is null")
      }
    } else {
      console.error(`Trying to move ${source?.name || 'null'} [${sourceMomentId}] ${where || 'to'} ${reference?.name || 'null'} [${referenceMomentId}] but one of them is null`)
    }
  }

  function addSpecificSynchronicCategory (name: string,
    specificsynchronicmodelId: string,
    where = "", // before, after, or in:<ssc-id> for inside
    textselection: TextSelection | null = null,
    abstractionType: string = '') {
      console.log("addSSC", name, where, specificsynchronicmodelId, "as", abstractionType, "with", textselection)
      if (abstractionType == 'generic') {
        abstractionType = ''
      }
      if (![ '', 'specialization', 'aggregation'].includes(abstractionType)) {
        console.log(`Wrong abstractionType ${abstractionType} in addSpecificSynchronicCategory. Fix code.`)
        // In case of error, fallback to generic abstractionType
        abstractionType = ''
      }
      let destination = null // if it remains null, then it will be added to the model itself.
      let childIndex = 0

      // textselection can have the "text" attribute, which is not
      // part of the Descriptem fields. Explicitly select
      // adequate fields.
      const descriptems = textselection ? [ {
        startIndex: textselection.startIndex,
        endIndex: textselection.endIndex,
        interviewId: textselection.interviewId
      } ] : []
      // Create a new SSCategory
      const data = {
        name,
        children: [],
        specificsynchronicmodelId,
        childIndex,
        abstractionType,
        interviewId: "",
        parentId: null as string | null,
        justification: {
          name: "",
          descriptems
        }
      }
      let children = []
      if (where.startsWith('inmodel:')) {
        data.specificsynchronicmodelId = where.slice(8)
        const model = getSpecificSynchronicModel(data.specificsynchronicmodelId)
        // Make a copy of previous children info
        if (model) {
          children = [ ...model.categories ]
          data.childIndex = children.length
          if (model.moment) {
            data.interviewId = model.moment.interviewId
          }
          // else it must be a generic category proxy, which means the interviewId is ""

          // parentId remains null, since we are at the top.
          repo.SpecificSynchronicCategory.save(data)
        } else {
          console.error("Invalid id for destination SSModel: ", data.specificsynchronicmodelId)
        }
      } else if (where.startsWith('in:')) {
        // Create a new Category in an existing Category
        destination = getSpecificSynchronicCategory(where.slice(3))
        if (destination) {
          // Make a copy of previous children info
          children = [ ...destination.children ]
          childIndex = children.length
          data.parentId = destination.id
          // It is not at the root of the model since it has a parent
          data.specificsynchronicmodelId = ""
          data.interviewId = destination.interviewId
          repo.SpecificSynchronicCategory.save(data)
        }
      } else if (where.startsWith('before:')) {
        // Create a new Category as parent of an existing Category
        const child = getSpecificSynchronicCategory(where.slice(7))
        if (child) {
          // Make a copy of previous children info
          // FIXME: check if child.parentId is null?
          if (child.parentId) {
            // There is already a parent - cannot update
            console.error(`Cannot create a new SSC - ${child.id} already has a parent`)
            return
          }
          (data.children as any) = [ { id: child.id } ]
          data.specificsynchronicmodelId = child.specificsynchronicmodelId
          data.interviewId = child.interviewId
          const history = useHistory()
          history.beginTransaction(`Add Specific Synchronic Category ${data.name}`)
          // Remove the child from the list of children of the model
          updateSpecificSynchronicCategory(child.id, { specificsynchronicmodelId: null })
          const ssc = repo.SpecificSynchronicCategory.save(data)
          history.commitTransaction()
          console.log(`New SSC ${ssc.id}`)
          // updateSpecificSynchronicCategory(child.id, { parentId: ssc.id })
        } else {
          console.error("Invalid id for destination SSCategory: ", where.slice(3))
        }
      } // FIXME: other cases (before/after) - to implement

      /*
      if (false) {
        // In all cases, update child moment indexes
        // Items before childIndex are the same. Renumber next ones.
        children.slice(childIndex).forEach(category => {
          updateSpecificSynchronicCategory(category.id, { childIndex: category.childIndex + 1 })
        })
      }
       */
  }

  function copySpecificSynchronicCategoryToModelInstance (sscId: string, model: SpecificSynchronicModel, recursive: boolean = false) {
    const sourceCategory = hydrateSpecificSynchronicCategory(sscId)
    const destinationModel = model
    if (sourceCategory && destinationModel) {
      const data = sourceCategory.toJSON(!recursive)
      // Strip ids fields to make the structure generic
      const strippedData = stripFields(data,
        [ 'id', 'ownerId', 'parentId',
          'detachedModelId', 'specificsynchronicmodelId',
          'interviewId', 'analysisId', 'justificationId',
          'descriptems', 'created', 'modified'
        ])
      const children = [ ...destinationModel.categories ]
      strippedData.childIndex = children.length
      if (destinationModel.moment) {
        strippedData.interviewId = destinationModel.moment.interviewId
      }
      strippedData.specificsynchronicmodelId = destinationModel.id
      // parentId remains null, since we are at the top.
      const category = repo.SpecificSynchronicCategory.save(strippedData)
      console.log("Copied", category)
    }
  }

  function copySpecificSynchronicCategoryToModel (sscId: string, modelId: string, recursive: boolean = false) {
    const model = getSpecificSynchronicModel(modelId)
    if (model) {
      copySpecificSynchronicCategoryToModelInstance(sscId, model, recursive)
    } else {
      console.log(`Error in copySpecificSynchronicCategoryToModel: empty destination model ${modelId}`)
    }
  }

  function copySpecificSynchronicModelToModel (ssmId: string, modelId: string) {
    const sourceModel = getSpecificSynchronicModel(ssmId)
    const destinationModel = getSpecificSynchronicModel(modelId)
    if (sourceModel && destinationModel) {
      // Recursively copy all root categories from source model to destination model
      sourceModel.categories.forEach(category =>
        copySpecificSynchronicCategoryToModelInstance(category.id, destinationModel, true))
    } else {
      console.log("Error in copySpecificSynchronicModelToModel" ,
        sourceModel === null ? '' : `empty source model ${ssmId}`,
        destinationModel === null ? '' : `empty source model ${modelId}`)
    }
  }

  function addModelFolder (parentId: string, name: string) {
    return repo.ModelFolder.save({ parentId, name })
  }

  function deleteAnnotation (annotationId: string) {
    repo.Annotation.where('id', annotationId).delete()
  }

  function deleteDescriptem (descriptemId: string) {
    repo.Descriptem.where('id', descriptemId).delete()
  }

  function deleteInterview (interviewId: string) {
    // FIXME: check cascaded deletion of elements
    repo.Interview.where('id', interviewId).delete()
  }

  function deleteModelFolder (folderId: string) {
    const history = useHistory()
    history.beginTransaction(`Delete model folder ${folderId}`)
    repo.ModelFolder.where('parentId', folderId).get().forEach(mf => deleteModelFolder(mf.id))
    // FIXME: delete genericdiachroniccategories
    //repo.CategoryModel.where('modelfolderId', folderId).get().forEach(cm => deleteCategoryModel(cm.id))
    //repo.MomentModel.where('modelfolderId', folderId).get().forEach(mm => deleteMomentModel(mm.id))
    repo.ModelFolder.where('id', folderId).delete()
    history.commitTransaction()
  }

  function deleteGenericDiachronicCategory (categoryId: string) {
    // FIXME: check cascade deletion of children
    const history = useHistory()
    history.beginTransaction(`Delete Generic Diachronic Category ${categoryId}`)
    repo.GenericDiachronicCategory.where('id', categoryId).delete()
    history.commitTransaction()
  }

  function deleteMoment (momentId: string) {
    // FIXME: check cascade deletion of justification/specificsynchronicmodel
    const history = useHistory()
    history.beginTransaction(`Delete moment ${momentId}`)
    repo.Moment.where('id', momentId).delete()
    repo.Justification.where('parentId', momentId).delete()
    history.commitTransaction()
  }

  function deleteProject (projectId: string) {
    const istore = useInterfaceStore()
    if (istore.currentProjectId === projectId) {
      istore.setCurrentProjectId("")
    }
    // Typescript prevents doing a simple for loop without going through shenanigans
    const history = useHistory()
    history.beginTransaction(`Delete  project ${projectId}`)
    repo.Moment.where('projectId', projectId).delete()
    repo.SpecificSynchronicModel.where('projectId', projectId).delete()
    repo.SpecificSynchronicCategory.where('projectId', projectId).delete()
    repo.Justification.where('projectId', projectId).delete()
    repo.Descriptem.where('projectId', projectId).delete()
    repo.DetachedSynchronicModel.where('projectId', projectId).delete()
    repo.Interview.where('projectId', projectId).delete()
    repo.ModelFolder.where('projectId', projectId).delete()
    repo.Annotation.where('projectId', projectId).delete()
    repo.Analysis.where('projectId', projectId).delete()
    repo.Project.where('id', projectId).delete()
    history.commitTransaction()
  }

  function doDeleteSpecificSynchronicCategory (categoryId: string, recursive: boolean = false) {
    const category = getSpecificSynchronicCategory(categoryId)
    if (category) {
      category.children.forEach(child => {
        if (recursive) {
          doDeleteSpecificSynchronicCategory(child.id, recursive)
        } else {
          updateSpecificSynchronicCategory(child.id, {
            parentId: category.parentId,
            specificsynchronicmodelId: category.specificsynchronicmodelId
          })
        }
      })
      repo.SpecificSynchronicCategory.where('id', categoryId).delete()
    }
  }

  function deleteSpecificSynchronicCategory (categoryId: string, recursive: boolean = false) {
    const category = getSpecificSynchronicCategory(categoryId)
    if (category) {
      const history = useHistory()
      history.beginTransaction(`Delete SpecificSynchronicCategory ${category.name} (${categoryId})`)
      doDeleteSpecificSynchronicCategory(categoryId, recursive)
      history.commitTransaction()
    }
  }

  function clearSpecificSynchronicModel (ssmId: string) {
    const model = getSpecificSynchronicModel(ssmId)
    if (model) {
      const history = useHistory()
      history.beginTransaction(`Clear specific synchronic model ${ssmId}`)
      model.categories.forEach(category => doDeleteSpecificSynchronicCategory(category.id, true))
      history.commitTransaction()
    } else {
      console.log(`Error in clearSpecificSynchronicModel: empty model ${ssmId}`)
    }
  }

  function setActiveInterview(projectId: string, interviewId: string, active: boolean = true) {
    const history = useHistory()
    history.beginTransaction(`Update interview ${interviewId} active status`)
    updateInterview(interviewId, { isActive: active })
    for (const moment of getMomentsByInterview(projectId, interviewId)) {
      if (moment.specificsynchronicmodel)
        updateElement(moment.specificsynchronicmodel, { isActive: active })
    }
    history.commitTransaction()
  }

  function setActiveDetachedModel(projectId: string, modelId: string, active: boolean = true) {
    const history = useHistory()
    history.beginTransaction(`Update detached model ${modelId} active status`)
    const detachedModel = getDetachedModel(projectId, modelId)
    if (detachedModel !== null) {
      updateElement(detachedModel.proxy, { isActive: active })
    }
    history.commitTransaction()
  }

  function duplicateDescriptem (descriptemId: string) {
    // Duplicate a Descriptem with the same parent
    const descriptem = getDescriptem(descriptemId)
    if (descriptem) {
      repo.Descriptem.save({
        ...descriptem.toJSON(),
        justificationId: descriptem.justificationId
      })
    }
  }

  function addTextSelectionToMoment (selectionData: TextSelection, momentId: string) {
    // Add JSON representation of text selection (Annotation or Descriptem) to moment
    const moment = getMoment(momentId)
    console.log("Add textselection", selectionData, "to", moment)
    if (moment) {
      if (!moment.justification) {
        // Create justification + descriptem
        repo.Justification.save({
          parentId: moment.id,
          descriptems: [
            selectionData
          ]
        })
      } else {
        repo.Descriptem.save({
          ...selectionData,
          justificationId: moment.justification.id
        })
      }
    }
  }

  function addTextSelectionToSpecificSynchronicCategory (selectionData: TextSelection, categoryId: string) {
    // Add JSON representation of text selection (Annotation or Descriptem) to SpecificSynchronicCategory
    const ssc = getSpecificSynchronicCategory(categoryId)
    if (ssc) {
      if (!ssc.justification) {
        // Create justification + descriptem
        repo.Justification.save({
          parentId: ssc.id,
          descriptems: [
            selectionData
          ]
        })
      } else {
        repo.Descriptem.save({
          ...selectionData,
          justificationId: ssc.justification.id
        })
      }
    }
  }

  /*
   * Copy a source moment (descriptems, model) to a destination moment
   */
  function copyMoment (sourceMomentId: string, destinationMomentId: string) {
    // Make sure source and destination exist
    const source = getMoment(sourceMomentId)
    const destination = getMoment(destinationMomentId)

    if (source && destination) {
      for (const descriptem of source.justification?.descriptems || []) {
        addTextSelectionToMoment(descriptem.toJSON(), destinationMomentId)
      }
      if (source.specificsynchronicmodel && destination.specificsynchronicmodel) {
        copySpecificSynchronicModelToModel(source.specificsynchronicmodel.id, destination.specificsynchronicmodel.id)
      }
    } else {
      console.log(`Cannot copy ${sourceMomentId} (${source?.name}) to ${destinationMomentId} (${destination?.name})`)
    }
  }

  function getGenericSynchronicGraphs (projectId: string): GraphInfo {
    // Return the generic synchronic graphs for the given projectId
    // It gets all defined specificsynchroniccategories (either from specific model or from template model)

    // Get all specificsynchroniccategories
    const allCategories = repo.SpecificSynchronicCategory
      .with('model')
      .where('projectId', projectId)
      .get()

    // Memoizing moment/model info - structure of
    // { momentId, detachedModelId } (exclusive) indexed by ssc id (instance)

    // Reconstitute structure
    const mapping = Object.fromEntries(allCategories.map(ssc => [ ssc.id, ssc ]))
    const children: Record<string, SpecificSynchronicCategory[]> = groupBy(allCategories, 'parentId')

    const instanceIdToContainerInfo: Record<string, ContainerInfo> = {}

    // We have to make 1 tree traversal to build the instance to container (moment or detached model) relationship
    // It may be factorizable with the nameToGeneric traversal, but
    // they are against different trees with potentially different
    // roots, so it is not that simple
    function propagateContainerInfo (ssc: SpecificSynchronicCategory, containerInfo: ContainerInfo | null = null) {
      if (instanceIdToContainerInfo[ssc.id] !== undefined) {
        // We already went through this ssc - circular reference somehow. Do not continue
        return
      }
      if (! containerInfo) {
        if (ssc.model) {
          containerInfo = {
            momentId: ssc.model.momentId,
            detachedModelId: ssc.model.detachedModelId,
            specificSynchronicModelId: ssc.model.id,
            parentId: ssc.parentId,
            active: ssc.model.isActive
          }
        } else {
          console.log(`Error: could not get containerInfo for ${ssc.id}`)
          containerInfo = {
            momentId: "",
            detachedModelId: "",
            specificSynchronicModelId: "",
            parentId: "",
            active: false
          }
        }
      }
      instanceIdToContainerInfo[ssc.id] = containerInfo;
      (children[ssc.id] || []).forEach((child: SpecificSynchronicCategory) => propagateContainerInfo(child, containerInfo))
    }
    // rootInstances only whose all instances are root. We want here
    // to add container info to all categories, starting from their
    // roots.
    allCategories.filter(ssc => !!ssc.specificsynchronicmodelId).forEach(ssc => propagateContainerInfo(ssc))

    // We know have a fully-initialized instanceIdToContainerInfo structure

    // Filter our inactive categories
    const categories = allCategories.filter(ssc => instanceIdToContainerInfo[ssc.id]?.active)

    const genericName = (category: SpecificSynchronicCategory) => {
      const name = category.name
      if (name.endsWith('/')) {
        const parent = mapping[category.parentId]
        if (parent) {
          return `${name}${parent.name}`
        } else {
          return `${name}`
        }
      } else {
        return name
      }
    }
    // console.log({ children, names })

    const names = groupBy(categories, genericName)

    // These will be updated during the categories traversal
    const rootCategoryNames: Set<string> = new Set()
    // List of root SSC instances
    const rootInstances: SpecificSynchronicCategory[] = []

    let errorCount = 0

    const genericCategories: Record<string, GenericCategory> = Object.fromEntries(
      Object.entries(names).map( ([name, instances]) => {
        const childrenNames = new Set(instances.map(ssc => (children[ssc.id] || []).map(c => genericName(c))).flat())
        const errors = []
        const roots = instances.filter(ssc => !!ssc.specificsynchronicmodelId)
        // It is a root in all instances
        const isRoot = (roots.length == instances.length)
        // else we would use: roots.length > 0 (it is root in at least 1 instance)

        if (isRoot) {
          rootCategoryNames.add(name)
          rootInstances.push(...roots)
        }
        // We maintain color consistency across categories with the same name,
        // so we can just use the first item color
        const color = instances[0]?.color || ''

        const types = new Set(instances
          // ignore abstraction type for ssc without child
          .filter(ssc => children[ssc.id])
          .map(ssc => ssc.abstractionType || 'generic'))
        let abstractionType = ''
        if (types.size > 1) {
          // More than 1 abstractionType: error, and keep ''
          errors.push(`There are ${types.size} differents abstraction types for ${name}: ${[...types]}`)
          errorCount++
        } else {
          abstractionType = [ ...types ][0] ?? ''
        }

        return [ name, {
          name,
          projectId,
          isRoot,
          errors,
          color,
          instances,
          childrenNames,
          abstractionType
        }]
      }))

    // console.log({ children, names, genericCategories })

    // Re-build the children graph + add momentIds/detachedModelIds info to every category
    const nameToGeneric = (name: string,
      ancestors: Set<string> | null = null): GenericCategory => {
      const generic: GenericCategory | undefined = genericCategories[name]

      if (ancestors === null) {
        ancestors = new Set()
      } else if (ancestors.has(name)) {
        // Prevent recursive structures
        const error = `Error in generic structure: ${name} is present as its own ancestor`
        errorCount++
        console.log(error)
        if (generic) {
          // Document the error in the byName mapping
          generic.errors = [ ...(generic.errors ?? []), error ]
        }
        return {
          name: `${name}`,
          projectId,
          errors: [ error ],
          isRoot: true,
          color: '',
          instances: generic?.instances || [],
          childrenNames: new Set(),
          abstractionType: ''
        }
      }
      /* Too costly:
      else {
      const rootAncestors = Array.from(ancestors).filter((name: string) => rootCategoryNames.has(name))
      // There should be only 1 rootAncestor. If there are more that 1 we have an inconsistency.
         if (rootAncestors.length > 1) {
         const error = `Error in generic structure: ${name} has more that 1 root ancestor`
         console.log(error)
         if (generic) {
         // Document the error in the byName mapping
            generic.errors = [ ...(generic.errors ?? []), error ]
            }
            return {
            name: `${name}`,
            errors: [ error ],
            isRoot: true,
            color: '',
            instances: generic?.instances || [],
            childrenNames: new Set(),
            abstractionType: ''
            }
            }
            }
       */

      if (! generic) {
        const error = `Inconsistency in GenericCategory building for ${name}`
        errorCount++
        console.log(error)
        return {
          name,
          projectId,
          errors: [ error ],
          isRoot: true,
          color: '',
          instances: [],
          childrenNames: new Set(),
          abstractionType: ''
        }
      }
      // We know we will follow the trees from their roots, so the
      // container information will correctly propagate

      const newAncestors = ancestors.union(new Set([ name ]))
      return Object.assign({},
        generic,
        { children: [...generic.childrenNames.values()].toSorted().map(cname => nameToGeneric(cname, newAncestors)) })
    }

    const specificSynchronicCategoryPath = (ssc: SpecificSynchronicCategory): SpecificSynchronicCategory[] => {
      // Return the path of specificsynchroniccategory from root category
      if (ssc.parentId) {
        const parent  = mapping[ssc.parentId]
        if (parent) {
          return [ ...specificSynchronicCategoryPath(parent), ssc ]
        } else {
          return [ ssc ]
        }
      } else {
        return [ ssc ]
      }
    }

    // Return the list of trees starting at rootCategoryNames,
    // which correspond to the GenericSynchronicCategories
    // and also the mapping by name
    return {
      categories: [ ...rootCategoryNames.values() ].toSorted().map(name => nameToGeneric(name, null)),
      byName: genericCategories,
      instanceIdToContainerInfo,
      errorCount,
      specificSynchronicCategoryPath
    }
  }

  // Build a DetachedSynchronicModel from the given graphs.
  // It builds it from the graph.categories, which can be filtered if needed
  function buildSynchronicModelFromGraphs (specificModel: SpecificSynchronicModel,
    graphs: GraphInfo): SpecificSynchronicModel | null {
    type SpecificSynchronicCategoryBasicType = {
      name: string,
      abstractionType: string,
      children: SpecificSynchronicCategoryBasicType[],
      detachedModelId?: string,
      model?: SpecificSynchronicModel
    }
    function jsonifyGenericCategory (gc: GenericCategory, model: SpecificSynchronicModel | null): SpecificSynchronicCategoryBasicType {
      const data: SpecificSynchronicCategoryBasicType = {
        name: gc.name,
        abstractionType: gc.abstractionType,
        // Do not transmit model info to children: only the root category should have it.
        children: gc.children?.map(child => jsonifyGenericCategory(child, null)) ?? [],
        detachedModelId: specificModel.detachedModelId
      }
      if (model) {
        data.model = model
      }
      return data
    }

    graphs.categories.forEach((category: GenericCategory) => {
      // FIXME: here we create from scratch every time. We should instead only update when necessary.
      // Actually pinia-orm updates when matching primaryKey, but it is id here and not
      // name
      // We do not want to use name as primaryKey (side effects)
      // We could extend jsonifyGenericCategory to include the "id" field for existing SSC (so that the ORM knows it should just update when existing)
      const data = jsonifyGenericCategory(category, specificModel)
      repo.SpecificSynchronicCategory.save(data)
    })
    return specificModel
  }

  /**
   * Merge a source JSON data structure into the given projectId
   *
   * It activates the destination project
   * Return an empty string if everything is ok
   * Return an error message in case of a problem
   */
  function mergeProjectData (source: any, intoProjectId: string) {
    // Build an importable subset that will not overwrite the main
    // project metadata

    const project = activateProject(intoProjectId)

    if (! project) {
      const message = `Cannot activate ${intoProjectId} for merging`
      console.log(message)
      return message
    }

    // Add a suffix to interview name if they conflict
    const interviewNames = project.interviews.map(interview => interview.name) ?? []
    for (const interview of source.interviews) {
      const basename = interview.name
      let name = basename
      let suffix = 1
      while (interviewNames.includes(name)) {
        name = `${basename} - ${suffix}`
        suffix += 1
      }
      interview.name = name
    }
    const sourceSubset = {
      // Set the project id to the destination project id
      id: intoProjectId,
      interviews: source.interviews,
      modelfolder: source.modelfolder,
      detachedmodels: source.detachedmodels ?? []
    }

    importProject(sourceSubset, "imported project", false)
    return ""
  }


  return {
    activateProject,
    addAnnotation,
    addGenericDiachronicCategory,
    addGenericDiachronicSubcategory,
    addGenericDiachronicCategoryToMoment,
    removeGenericDiachronicCategory,
    addModelFolder,
    addMoment,
    addSpecificSynchronicCategory,
    copySpecificSynchronicCategoryToModel,
    copySpecificSynchronicModelToModel,
    addTextSelectionToMoment,
    addTextSelectionToSpecificSynchronicCategory,
    buildSynchronicModelFromGraphs,
    createProject,
    deleteAnnotation,
    deleteDescriptem,
    deleteDetachedModel,
    deleteGenericDiachronicCategory,
    deleteInterview,
    deleteModelFolder,
    deleteMoment,
    deleteProject,
    deleteSpecificSynchronicCategory,
    clearSpecificSynchronicModel,
    duplicateDescriptem,
    importProject,
    hydrateFolder,
    hydrateMoment,
    hydrateSpecificSynchronicCategory,
    hydrateSpecificSynchronicModel,
    hydrateProject,
    hydrateAndStripProject,
    getAllProjects,
    getProject,
    getFullProject,
    getProjectByName,
    getFolder,
    getRepo,
    getAnalysis,
    getAnnotation,
    getDescriptem,
    getDescriptemsByInterview,
    getDescriptemsByProject,
    getGenericSynchronicGraphs,
    createDetachedModel,
    getDetachedModel,
    getDetachedModels,
    getGenericDiachronicCategories,
    getGenericDiachronicCategory,
    getInterview,
    getInterviewAnnotations,
    getInterviewByMoment,
    getInterviewsByProject,
    getJustification,
    getJustificationParent,
    getMoment,
    getMoments,
    getMomentsByName,
    getMomentsByPrefix,
    getMomentsByProject,
    getNotes,
    getSpecificSynchronicCategory,
    getSpecificSynchronicCategoriesByName,
    getSpecificSynchronicCategoriesByProject,
    getSpecificSynchronicCategoriesByModel,
    getSpecificSynchronicCategoryNamesByPrefix,
    getSpecificSynchronicModel,
    getSpecificSynchronicModels,
    isProjectLoaded,
    loadProject,
    loadStoredProject,
    moveMoment,
    copyMoment,
    updateDescriptem,
    updateElement,
    updateMoment,
    updateMomentColor,
    updateProject,
    recursiveUpdateMoment,
    updateModelFolder,
    updateSpecificSynchronicCategory,
    updateSynchronicCategoryColor,
    updateGenericDiachronicCategory,
    mergeProjectData,
    setActiveInterview,
    setActiveDetachedModel
  }
})
