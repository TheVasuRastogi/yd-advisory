import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiInfo } from 'react-icons/fi';
import { initGA } from '../utils/analytics';
import { getCookieConsent, saveCookieConsent } from '../utils/cookieConsent';

const Banner = styled(motion.div)`
  position: fixed;
  left: ${props => props.theme.spacing[4]};
  right: ${props => props.theme.spacing[4]};
  bottom: ${props => props.theme.spacing[4]};
  z-index: ${props => props.theme.zIndex.banner};
  max-width: 720px;
  margin: 0 auto;
  background: ${props => props.theme.colors.white};
  border: 1px solid ${props => props.theme.colors.primary[100]};
  border-radius: ${props => props.theme.borderRadius.xl};
  box-shadow:
    0 10px 40px rgba(15, 118, 110, 0.16),
    0 2px 8px rgba(0, 0, 0, 0.06);
  padding: ${props => props.theme.spacing[5]} ${props => props.theme.spacing[6]};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing[4]};

  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    left: ${props => props.theme.spacing[3]};
    right: ${props => props.theme.spacing[3]};
    bottom: ${props => props.theme.spacing[3]};
    padding: ${props => props.theme.spacing[4]};
    /* Keep clear of floating WhatsApp/phone buttons */
    margin-bottom: 88px;
  }
`;

const Content = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing[3]};
  align-items: flex-start;
`;

const IconWrap = styled.div`
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: ${props => props.theme.borderRadius.lg};
  background: ${props => props.theme.colors.primary[50]};
  color: ${props => props.theme.colors.primary[700]};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
`;

const TextBlock = styled.div`
  flex: 1;
  min-width: 0;

  h2 {
    margin: 0 0 ${props => props.theme.spacing[2]};
    font-size: ${props => props.theme.fontSizes.lg};
    font-weight: ${props => props.theme.fontWeights.semibold};
    color: ${props => props.theme.colors.primary[900]};
    letter-spacing: -0.01em;
  }

  p {
    margin: 0;
    font-size: ${props => props.theme.fontSizes.sm};
    line-height: 1.55;
    color: ${props => props.theme.colors.gray[600]};
  }

  a {
    color: ${props => props.theme.colors.primary[700]};
    font-weight: ${props => props.theme.fontWeights.medium};
    text-decoration: underline;
    text-underline-offset: 2px;

    &:hover {
      color: ${props => props.theme.colors.primary[500]};
    }
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.spacing[2]};
  justify-content: flex-end;

  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    flex-direction: column;

    button {
      width: 100%;
    }
  }
`;

const Button = styled.button`
  border: none;
  cursor: pointer;
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[4]};
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.semibold};
  font-family: inherit;
  transition: background ${props => props.theme.transitions.fast},
    color ${props => props.theme.transitions.fast},
    border-color ${props => props.theme.transitions.fast},
    transform ${props => props.theme.transitions.fast};

  &:active {
    transform: translateY(1px);
  }
`;

const AcceptButton = styled(Button)`
  background: linear-gradient(135deg, ${props => props.theme.colors.primary[500]}, ${props => props.theme.colors.primary[700]});
  color: ${props => props.theme.colors.white};

  &:hover {
    background: linear-gradient(135deg, ${props => props.theme.colors.primary[600]}, ${props => props.theme.colors.primary[800]});
  }
`;

const SecondaryButton = styled(Button)`
  background: ${props => props.theme.colors.white};
  color: ${props => props.theme.colors.primary[800]};
  border: 1px solid ${props => props.theme.colors.primary[200]};

  &:hover {
    background: ${props => props.theme.colors.primary[50]};
    border-color: ${props => props.theme.colors.primary[300]};
  }
`;

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getCookieConsent();
    if (!existing) {
      setVisible(true);
      return;
    }
    if (existing.analytics) {
      initGA();
    }
  }, []);

  const acceptAll = () => {
    saveCookieConsent({ analytics: true, marketing: true, preferences: true });
    initGA();
    setVisible(false);
  };

  const acceptNecessary = () => {
    saveCookieConsent({ analytics: false, marketing: false, preferences: false });
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <Banner
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <Content>
            <IconWrap aria-hidden>
              <FiInfo />
            </IconWrap>
            <TextBlock>
              <h2>We use cookies</h2>
              <p>
                We use cookies to keep the site working and to understand how it is used.
                You can accept all cookies or continue with necessary cookies only.
                See our <Link to="/cookies">Cookie Policy</Link> for details.
              </p>
            </TextBlock>
          </Content>
          <Actions>
            <SecondaryButton type="button" onClick={acceptNecessary}>
              Necessary only
            </SecondaryButton>
            <AcceptButton type="button" onClick={acceptAll}>
              Accept all
            </AcceptButton>
          </Actions>
        </Banner>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
