import { createBrowserRouter } from "react-router";
import { LandingPage } from "./components/LandingPage";
import { Blog } from "./components/Blog";
import { ArticleReactSecurity } from "./components/ArticleReactSecurity";
import { ArticleMobileAppsDevelopment } from "./components/ArticleMobileAppsDevelopment";
import { ArticleUIUXBestPractices } from "./components/ArticleUIUXBestPractices";
import { Dashboard } from "./components/Dashboard";
import { EmergencyReport } from "./components/EmergencyReport";
import { InspectionStatus } from "./components/InspectionStatus";
import { SafetyGuide } from "./components/SafetyGuide";
import { History } from "./components/History";
import { Profile } from "./components/Profile";
import { EditProfile } from "./components/EditProfile";
import { Login } from "./components/Login";
import { SignUp } from "./components/SignUp";
import { ForgotPassword } from "./components/ForgotPassword";
import { PrivacyPolicy } from "./components/PrivacyPolicy";
import { TermsConditions } from "./components/TermsConditions";
import { HelpSupport } from "./components/HelpSupport";
import { MainLayout } from "./components/MainLayout";
import { AuthLayout } from "./components/AuthLayout";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/blog",
    Component: Blog,
  },
  {
    path: "/blog/react-security",
    Component: ArticleReactSecurity,
  },
  {
    path: "/blog/mobile-apps-development",
    Component: ArticleMobileAppsDevelopment,
  },
  {
    path: "/blog/ui-ux-best-practices",
    Component: ArticleUIUXBestPractices,
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      { path: "login", Component: Login },
      { path: "signup", Component: SignUp },
      { path: "forgot-password", Component: ForgotPassword },
    ],
  },
  {
    path: "/app",
    Component: MainLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "report", Component: EmergencyReport },
      { path: "inspection/:inspectionId", Component: InspectionStatus },
      { path: "safety", Component: SafetyGuide },
      { path: "history", Component: History },
      { path: "profile", Component: Profile },
      { path: "edit-profile", Component: EditProfile },
      { path: "privacy", Component: PrivacyPolicy },
      { path: "terms", Component: TermsConditions },
      { path: "help", Component: HelpSupport },
    ],
  },
]);