import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { HelmetProvider } from 'react-helmet-async';
import theme from './styles/theme';
import GlobalStyle from './styles/GlobalStyle';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import FloatingActionButtons from './components/FloatingActionButtons';
import CookieConsent from './components/CookieConsent';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import SubServiceDetail from './pages/SubServiceDetail';
import Team from './pages/Team';
import TeamMemberDetail from './pages/TeamMemberDetail';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Calculator from './pages/Calculator';
import ValuationCalculator from './pages/ValuationCalculator';
import IPValuation from './pages/IPValuation';
import IPValuationCalculator from './pages/IPValuationCalculator';
import Templates from './pages/Templates';
import Transparency from './pages/Transparency';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import Sitemap from './pages/Sitemap';
import DealDesk from './pages/DealDesk';
import DealDeskDetail from './pages/DealDeskDetail';
import DealBoard from './pages/DealBoard';
import PartnershipPage from './pages/CareersPartnership';
import CareersJob from './pages/CareersJob';
import NotFound from './pages/NotFound';

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ScrollToTop />
          <div className="App">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/comprehensive-business-valuation-advisory/:subSlug" element={<SubServiceDetail />} />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="/team" element={<Team />} />
                <Route path="/team/:id" element={<TeamMemberDetail />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogDetail />} />
                <Route path="/templates" element={<Templates />} />
                <Route path="/calculator" element={<Calculator />} />
                <Route path="/valuation-calculator" element={<ValuationCalculator />} />
                <Route path="/ip-valuation" element={<IPValuation />} />
                <Route path="/ip-valuation-calculator" element={<IPValuationCalculator />} />
                <Route path="/transparency" element={<Transparency />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsOfService />} />
                <Route path="/cookies" element={<CookiePolicy />} />
                <Route path="/sitemap" element={<Sitemap />} />
                <Route path="/deal-desk" element={<DealDesk />} />
                <Route path="/deal-desk/:slug" element={<DealDeskDetail />} />
                <Route path="/deal-board" element={<DealBoard />} />
                <Route path="/careers" element={<CareersJob />} />
                <Route path="/careers/partnership" element={<PartnershipPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            <FloatingActionButtons />
            <CookieConsent />
          </div>
        </Router>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
