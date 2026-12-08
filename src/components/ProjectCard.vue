<template>
  <q-card
    v-if="projectInfo"
    class="project-card">
    <q-card-section :class="{
                            'bg-positive': isCurrentProject,
                            'bg-secondary': !isCurrentProject,
                            'text-white': true
                            }">
      <router-link
        style="text-decoration: none; color: inherit;"
        :to="{ name: 'interviews', params: { projectId: projectId } }">
        <div
          :title="`Loaded from ${projectInfo.filename}`"
          class="text-h6">
          <q-icon
            size="xs"
            name="mdi-semantic-web" />
          {{ projectInfo.name }}
          </div>
      </router-link>
      <div class="text-subtitle2">{{ projectInfo.interview_count }} interviews</div>
      <div class="text-subtitle2" v-if="last_saved_date">
        <span v-if="projectInfo.filename">Last saved</span>
        <span v-else>Created</span>
        {{ last_saved_date }}
      </div>
    </q-card-section>

    <q-separator />

    <p class="q-pa-sm">{{ projectInfo.note }}</p>

    <q-card-actions align="right">
      <q-btn :to="{ name: 'interviews', params: { projectId: projectId } }" flat>Edit</q-btn>
      <q-btn title="Save project in browser database"
             @click="doStoreProject(projectId)"
             v-if="isCurrentProject"
             :disable="!isModified"
             flat>{{ isModified ? "Save" : "Saved" }} </q-btn>
      <ElementMenu
        :actions="menuActions" />
    </q-card-actions>

    <q-expansion-item
      class="pa-md-xs"
      :label="`${projectInfo.version_count} stored versions`"
      header-class="text-caption"
      dense
      dense-toggle>
      <StorageList
        :projectId="projectId" />
    </q-expansion-item>

    </q-card>
</template>

<script setup lang="ts">

  import moment from 'moment'
  import { computed } from 'vue'
  import { useQuasar, exportFile } from 'quasar'
  import { storeToRefs } from 'pinia'

  import SpecificSynchronicCategory from 'stores/models/specificsynchroniccategory'

  import { useProjectStore } from 'stores/projectStore'
  import { useInterfaceStore } from 'stores/interface'
  import { storeProject, getStoredProjectInfo, getStoredProjectData, deleteStoredProject } from 'stores/storage'
  import { timestampAdd } from 'stores/util'

  import ElementMenu from './ElementMenu.vue'
  import StorageList from './StorageList.vue'

  const $q = useQuasar()

  const store = useProjectStore()

  const istore = useInterfaceStore()

  const props = defineProps({
      projectId: { type: String, default: "" }
  })

  const { currentProjectId, isModified } = storeToRefs(istore)

  const isCurrentProject = computed(() => currentProjectId.value == props.projectId)

  const currentProject = computed(() => store.getProject(currentProjectId.value))

  const projectInfo = computed(() => {
      // One corner case is the creation of a new blank project, that we will not have stored yet.
      const storedInfo = getStoredProjectInfo(props.projectId)
      if (storedInfo) {
          return storedInfo
      } else {
          // Check local
          const project = currentProject.value
          if (project) {
              return {
                  filename: null,
                  name: project.name,
                  interview_count: project.interviews.length,
                  note: project.note,
                  version_count: 0,
                  date: project.created
              }
          } else {
              // We are trying to display a non-existant project.
              return null
          }
      }
  })

  const last_saved_date = computed(() => {
      return projectInfo.value ? moment(projectInfo.value.date).fromNow() : null
  })

  function doStoreProject (projectId: string) {
      const basename = storeProject(projectId)
      istore.setModified(false)
      $q.notify({
          type: 'info',
          message: `Stored as ${basename}`
      })
  }

  function doUpmtExport (projectId: string) {
      const data = store.hydrateProject(projectId)
      exportFile(timestampAdd(`${projectId}.upmt`), JSON.stringify(data, null, 2))
  }

  /* Ask for confirmation then delete project */
  function doDeleteProject (projectId: string) {
      $q.dialog({
          title: `Confirm project deletion`,
          html: true,
          message: `<p>Do you confirm the deletion of project <strong>${projectId}</strong>?</p><p>Note that it will download the latest version on your computer, so that you have a last trace.</p>`,
          cancel: true,
          persistent: true
      }).onOk(() => {
          // Make a last copy for safety
          doUpmtExport(projectId)
          deleteStoredProject(projectId)
          store.deleteProject(projectId)
          $q.notify({
              type: 'info',
              message: `Deleted project ${projectId}`
          })
          istore.forceRefresh()
      })
  }

  function doCsvExport (projectId: string) {
      const categories = store.getSpecificSynchronicCategoriesByProject(projectId)
      console.log("CSV", { categories })
      const categoryDict = Object.fromEntries(categories.map(category => [ category.id, category ]))

      const categoryName = (category: SpecificSynchronicCategory | undefined): string => {
      if (! category) {
          return "??"
          } else if (! category.parentId) {
              // Root category - single label
              return category.name
          } else {
              const parent = categoryDict[category.parentId]
              return `${categoryName(parent)} / ${category.name}`
          }
      }
      const data = categories.map(category => {
          const catName = categoryName(category)
          const interviews = Object.fromEntries(store.getInterviewsByProject(projectId).map(interview => [ interview.id, interview ]))

          if (category.justification?.descriptems) {
              return category.justification.descriptems.map(descriptem =>
                  [ catName,
                    interviews[category.interviewId]?.name ?? "",
                    descriptem.text,
                    descriptem.startIndex,
                    descriptem.endIndex ])
          } else {
              return []
          }
      }).flat()
      // Define CSV columns
      data.unshift([ "Category", "Interview", "Descriptem", "Start", "End" ])

      exportFile(timestampAdd(`${projectId}.csv`),
                 data.map(line => line.map(v => `"${v.toString().replace(/\n/g, ' ').replace(/"/g, '\'')}"`).join(",")).join("\n"))
  }

  function doMergeIntoCurrent (projectId: string) {
      // Merge given projectId file into current project
      const data = getStoredProjectData(projectId)
      if (data && currentProject.value) {
          const result = store.mergeProjectData(data, currentProject.value.id)
          if (result) {
              $q.notify({
                  type: 'error',
                  message: `Cannot merge data: ${result}`
              })
          } else {
              $q.notify({
                  type: 'info',
                  message: `Merged ${data.interviews.length} interviews into ${currentProject.value.name}`
              })
          }
      }
  }

  import type { NamedAction } from 'components/util.ts'
  const menuActions: NamedAction[] = [
      [ "Download project file", () => doUpmtExport(props.projectId) ],
      [ "Export as CSV", () => doCsvExport(props.projectId) ],
      [ "Delete project", () => doDeleteProject(props.projectId) ]
  ]
  if (currentProject.value && currentProjectId.value !== props.projectId) {
      menuActions.push([ `Merge into current project ${currentProject.value.name}`, () => doMergeIntoCurrent(props.projectId) ])
  }
</script>
<style scoped>
.project-card {
    width: var(--project-width);
}
</style>
