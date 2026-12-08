import { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('pages/IndexPage.vue') },
      { path: 'home', redirect: '/' },
      { path: 'spreadsheet/:projectId', name: 'spreadsheet', component: () => import('pages/GenericVisualisationPage.vue'), props: true },
      { path: 'descriptems/:projectId', name: 'descriptems', component: () => import('pages/DescriptemPage.vue'), props: true },
      { path: 'models/:projectId', name: 'models', component: () => import('pages/SynchronicModelsPage.vue'), props: true },
      { path: 'specificsynchroniccategories/:projectId',
        name: 'specificsynchroniccategories',
        component: () => import('pages/SynchronicCategoriesPage.vue'),
        props: true
      },
      { path: 'synchronic-graph/:projectId',
        name: 'synchronic-graph',
        component: () => import('pages/SynchronicGraphPage.vue'),
        props: true
      },
      { path: 'episodes/:projectId', name: 'episodes', component: () => import('pages/EpisodeAnalysisPage.vue'), props: true },
      { path: 'interviews/:projectId', name: 'interviews', component: () => import('pages/InterviewsListPage.vue'), props: true },
      { path: 'interviews/:projectId/:interviewId', name: 'interview-detail', component: () => import('pages/InterviewWorkspacePage.vue'), props: true },
      { path: 'sequence-alignment/:projectId', name: 'sequence-alignment', component: () => import('pages/SequenceAlignmentPage.vue'), props: true },
      { path: 'transition-graph/:projectId', name: 'transition-graph', component: () => import('pages/TransitionGraphPage.vue'), props: true },
      { path: 'diachronic-synchronic-matrix/:projectId', name: 'diachronic-synchronic-matrix', component: () => import('pages/DiachronicSynchronicMatrixPage.vue'), props: true },
      { path: 'synchronic-organizer/:projectId', name: 'synchronic-organizer', component: () => import('pages/SynchronicOrganizerPage.vue'), props: true },
      { path: 'generic-synchronic-graph/:projectId', name: 'generic-synchronic-graph', component: () => import('pages/GenericSynchronicGraphPage.vue'), props: true },
      { path: 'project/:projectId', name: 'project', component: () => import('pages/ProjectPage.vue'), props: true },
      { path: 'init', name: 'init', component: () => import('pages/InitPage.vue'), props: { source: './OPEVA-G1.upmt' } },
      { path: 'example', name: 'example', component: () => import('pages/InitPage.vue'), props: { source: './assets/example.upmt' } },
      { path: 'debug', name: 'debug', component: () => import('pages/DebugPage.vue') }
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
