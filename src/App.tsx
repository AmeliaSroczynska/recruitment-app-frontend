import { lazy, Suspense } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '@/auth/AuthProvider'
import { RequireAuth } from '@/auth/RequireAuth'
import { ViewTransitionListener } from '@/components/login/TransitionLink'
import CandidateCodePage from '@/page/CandidateCodePage'
import CandidateLoginPage from '@/page/CandidateLoginPage'
import HomePage from '@/page/HomePage'
import OrganizationCodePage from '@/page/OrganizationCodePage'
import OrganizationLoginPage from '@/page/OrganizationLoginPage'
import PanelChoicePage from '@/page/PanelChoicePage'

const load = {
  ApplicationDetailPage: () => import('@/page/ApplicationDetailPage'),
  ApplicationsPage: () => import('@/page/ApplicationsPage'),
  CalendarPage: () => import('@/page/CalendarPage'),
  CandidateApplicationPage: () => import('@/page/CandidateApplicationPage'),
  CandidateHomePage: () => import('@/page/CandidateHomePage'),
  CandidateLayout: () => import('@/page/CandidateLayout'),
  CandidateOnboardingPage: () => import('@/page/CandidateOnboardingPage'),
  CreateOrganizationPage: () => import('@/page/CreateOrganizationPage'),
  FaqPage: () => import('@/page/FaqPage'),
  FormsPage: () => import('@/page/FormsPage'),
  InterviewsPage: () => import('@/page/InterviewsPage'),
  KnowledgePage: () => import('@/page/KnowledgePage'),
  MentorProfilePage: () => import('@/page/MentorProfilePage'),
  MentorsPage: () => import('@/page/MentorsPage'),
  MorePage: () => import('@/page/MorePage'),
  OrganizationChoicePage: () => import('@/page/OrganizationChoicePage'),
  PanelLayout: () => import('@/page/PanelLayout'),
  PanelSectionPage: () => import('@/page/PanelSectionPage'),
  PublicFormPage: () => import('@/page/PublicFormPage'),
  SettingsPage: () => import('@/page/SettingsPage'),
  StatisticsPage: () => import('@/page/StatisticsPage'),
  TasksPage: () => import('@/page/TasksPage'),
}

const ApplicationDetailPage = lazy(load.ApplicationDetailPage)
const ApplicationsPage = lazy(load.ApplicationsPage)
const CalendarPage = lazy(load.CalendarPage)
const CandidateApplicationPage = lazy(load.CandidateApplicationPage)
const CandidateHomePage = lazy(load.CandidateHomePage)
const CandidateLayout = lazy(load.CandidateLayout)
const CandidateOnboardingPage = lazy(load.CandidateOnboardingPage)
const CreateOrganizationPage = lazy(load.CreateOrganizationPage)
const FaqPage = lazy(load.FaqPage)
const FormsPage = lazy(load.FormsPage)
const InterviewsPage = lazy(load.InterviewsPage)
const KnowledgePage = lazy(load.KnowledgePage)
const MentorProfilePage = lazy(load.MentorProfilePage)
const MentorsPage = lazy(load.MentorsPage)
const MorePage = lazy(load.MorePage)
const OrganizationChoicePage = lazy(load.OrganizationChoicePage)
const PanelLayout = lazy(load.PanelLayout)
const PanelSectionPage = lazy(load.PanelSectionPage)
const PublicFormPage = lazy(load.PublicFormPage)
const SettingsPage = lazy(load.SettingsPage)
const StatisticsPage = lazy(load.StatisticsPage)
const TasksPage = lazy(load.TasksPage)

const organizationPages: Record<string, () => Promise<unknown>> = {
  applications: load.ApplicationsPage,
  more: load.MorePage,
  forms: load.FormsPage,
  interviews: load.InterviewsPage,
  calendar: load.CalendarPage,
  settings: load.SettingsPage,
  tasks: load.TasksPage,
  mentors: load.MentorsPage,
  knowledge: load.KnowledgePage,
  faq: load.FaqPage,
  statistics: load.StatisticsPage,
}

const candidatePages: Record<string, () => Promise<unknown>> = {
  application: load.CandidateApplicationPage,
  onboarding: load.CandidateOnboardingPage,
}

function preloadCurrentPage() {
  const [, panel, , section, id] = window.location.pathname.split('/')
  if (panel === 'organization') {
    void load.PanelLayout()
    if (section === 'applications' && id) {
      void load.ApplicationDetailPage()
    } else if (section === 'mentors' && id) {
      void load.MentorProfilePage()
    } else {
      void (organizationPages[section] ?? load.ApplicationsPage)()
    }
  } else if (panel === 'candidate') {
    void load.CandidateLayout()
    void (candidatePages[section] ?? load.CandidateHomePage)()
  } else if (panel === 'form') {
    void load.PublicFormPage()
  }
}

preloadCurrentPage()

function App() {
  return (
    <BrowserRouter>
      <ViewTransitionListener />
      <AuthProvider>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<PanelChoicePage />} />
            <Route path="/form/:slug" element={<PublicFormPage />} />
            <Route path="/login/candidate" element={<CandidateLoginPage />} />
            <Route
              path="/login/candidate/code"
              element={<CandidateCodePage />}
            />
            <Route
              path="/login/organization"
              element={<OrganizationLoginPage />}
            />
            <Route
              path="/login/organization/code"
              element={<OrganizationCodePage />}
            />
            <Route element={<RequireAuth />}>
              <Route
                path="/login/candidate/organization"
                element={<OrganizationChoicePage panel="candidate" />}
              />
              <Route
                path="/login/organization/organization"
                element={<OrganizationChoicePage panel="organization" />}
              />
              <Route
                path="/login/organization/new"
                element={<CreateOrganizationPage />}
              />
              <Route path="/candidate/:editionId" element={<CandidateLayout />}>
                <Route index element={<CandidateHomePage />} />
                <Route
                  path="application"
                  element={<CandidateApplicationPage />}
                />
                <Route
                  path="onboarding"
                  element={<CandidateOnboardingPage />}
                />
              </Route>
              <Route path="/organization/:editionId" element={<PanelLayout />}>
                <Route index element={<Navigate to="applications" replace />} />
                <Route path="applications" element={<ApplicationsPage />} />
                <Route
                  path="applications/:applicationId"
                  element={<ApplicationDetailPage />}
                />
                <Route path="more" element={<MorePage />} />
                <Route path="forms" element={<FormsPage />} />
                <Route path="interviews" element={<InterviewsPage />} />
                <Route path="calendar" element={<CalendarPage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="tasks" element={<TasksPage />} />
                <Route path="mentors" element={<MentorsPage />} />
                <Route
                  path="mentors/:mentorId"
                  element={<MentorProfilePage />}
                />
                <Route path="knowledge" element={<KnowledgePage />} />
                <Route path="faq" element={<FaqPage />} />
                <Route path="statistics" element={<StatisticsPage />} />
                <Route path=":section" element={<PanelSectionPage />} />
              </Route>
            </Route>
          </Routes>
        </Suspense>
      </AuthProvider>
      <Analytics />
    </BrowserRouter>
  )
}

export default App
