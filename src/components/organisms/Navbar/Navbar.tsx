import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import type { NavbarProps } from "./Navbar.types";
import { Icon } from "../../atoms/Icon";
import { PsicoManagerLogo } from "../../atoms/Icon/icons/PsicoManagerLogo";

// Animação de rotação para o hambúrguer
const rotate360 = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const NavbarContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;

  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0;

  width: 100vw;
  height: 45px;
  background: ${({ theme }) => theme.colors.neutral00};
  border-bottom: 1px solid ${({ theme }) => theme.colors.neutral40};
  box-sizing: border-box;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 49px;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    height: 56px;
  }
`;

const MobileLeftSection = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
  width: 100px;
  height: 45px;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const MobileHamburgerButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 8px 8px 10px;
  gap: 8px;

  width: 50px;
  height: 45px;
  background: transparent;
  border: none;
  cursor: pointer;

  /* Remove todos os efeitos de clique */
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  -khtml-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;

  &:active {
    background: transparent !important;
    transform: none !important;
  }

  &:focus {
    outline: none;
  }

  .hamburger-icon {
    transition: transform 0.3s ease;

    &.rotating {
      animation: ${rotate360} 0.3s ease-in-out;
    }
  }
`;

const MobileSearchButton = styled.button`
  display: flex;
  align-items: center;
  padding: 6px;
  gap: 6px;

  width: 40px;
  height: 26px;
  background: ${({ theme }) => theme.colors.neutral00};
  border: 1px solid ${({ theme }) => theme.colors.neutral60};
  border-radius: 4px;
  cursor: pointer;
  box-sizing: border-box;

  /* Remove todos os efeitos de clique */
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  -khtml-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;

  &:active {
    background: ${({ theme }) => theme.colors.neutral00} !important;
    transform: none !important;
  }

  &:focus {
    outline: none;
  }
`;

const MobileNavBarButtons = styled.div`
  display: flex;
  align-items: center;
  padding: 8px 10px;
  gap: 8px;
  width: 50px;
  height: 49px;
`;

const MobileRightSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 10px;
  gap: 4px;

  width: 164px;
  height: 45px;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const DesktopLeftSection = styled.div`
  display: none;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    height: 100%;
    flex: 1;
    gap: 16px;
    padding-left: 25px;
    max-width: 378px;
  }
`;

const Logo = styled.div`
  width: 137px;
  height: 22px;
  display: flex;
  align-items: center;
`;

const Divider = styled.div`
  width: 1px;
  height: 49px;
  background: ${({ theme }) => theme.colors.neutral10};

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    height: 56px;
  }
`;

const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 4px 16px;
  gap: 10px;

  width: 183px;
  height: 28px;
  background: ${({ theme }) => theme.colors.neutral00};
  border: 1px solid ${({ theme }) => theme.colors.neutral60};
  border-radius: 8px;
  box-sizing: border-box;
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
  font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
  font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
  line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};
  color: ${({ theme }) => theme.colors.neutral60};
  width: 101px;
  height: 24px;

  &::placeholder {
    color: ${({ theme }) => theme.colors.neutral60};
  }
`;

const DesktopRightSection = styled.div`
  display: none;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    width: 164px;
    height: 49px;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    height: 49px;
  }
`;

const NavbarButton = styled.button`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 8px 10px;
  gap: 8px;

  width: 50px;
  height: 49px;
  background: transparent;
  border: none;
  cursor: pointer;

  /* Remove todos os efeitos de clique */
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  -khtml-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;

  &:active {
    background: transparent !important;
    transform: none !important;
  }

  &:focus {
    outline: none;
  }
`;

const NotificationButton = styled.button`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0px 10px;
  gap: 8px;

  width: 50px;
  height: 49px;
  background: transparent;
  border: none;
  cursor: pointer;

  /* Remove todos os efeitos de clique */
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  -khtml-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;

  &:active {
    background: transparent !important;
    transform: none !important;
  }

  &:focus {
    outline: none;
  }
`;

const NotificationBadge = styled.div`
  position: relative;
  width: 20px;
  height: 20px;

  .bell-icon {
    position: absolute;
    width: 20px;
    height: 21px;
    left: 0px;
    top: -0.5px;
  }

  .badge {
    position: absolute;
    width: 15px;
    height: 14.82px;
    left: 13px;
    top: -2.52px;
    background: ${({ theme }) => theme.colors.errorMedium};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;

    .badge-text {
      font-family: ${({ theme }) => theme.typography.body4Bold.fontFamily};
      font-weight: ${({ theme }) => theme.typography.body4Bold.fontWeight};
      font-size: 9px;
      line-height: 18px;
      color: ${({ theme }) => theme.colors.neutral00};
    }
  }
`;

const UserAvatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;

  width: 30px;
  height: 30px;

  width: 64px;
  height: 49px;
  padding: 0 10px;
`;

const Avatar = styled.div`
  width: 30px;
  height: 30px;
  background: ${({ theme }) => theme.colors.neutral60};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  .avatar-text {
    font-family: ${({ theme }) => theme.typography.body1Bold.fontFamily};
    font-weight: ${({ theme }) => theme.typography.body1Bold.fontWeight};
    font-size: 15px;
    line-height: 24px;
    color: ${({ theme }) => theme.colors.neutral00};
    width: 20px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const DropDownIcon = styled.div`
  display: flex;
  width: 10px;
  height: 24px;
  justify-content: center;
  align-items: center;
`;

export const Navbar: React.FC<NavbarProps> = ({
  onMenuToggle,
  className,
  id,
  "data-testid": dataTestId,
}) => {
  const [isHamburgerRotating, setIsHamburgerRotating] = useState(false);

  const handleHamburgerClick = () => {
    setIsHamburgerRotating(true);
    onMenuToggle?.();

    // Reset da animação após 300ms
    setTimeout(() => {
      setIsHamburgerRotating(false);
    }, 300);
  };

  const handleVideoClick = () => {
    console.log("Video clicked");
  };

  const handleNotificationClick = () => {
    console.log("Notification clicked");
  };

  const handleSearchClick = () => {
    console.log("Search clicked");
  };

  return (
    <NavbarContainer className={className} id={id} data-testid={dataTestId}>
      <MobileLeftSection>
        <MobileHamburgerButton onClick={handleHamburgerClick}>
          <Icon
            name="hamburgerMobile"
            color={"#334094"}
            className={`hamburger-icon ${
              isHamburgerRotating ? "rotating" : ""
            }`}
          />
        </MobileHamburgerButton>
        <MobileSearchButton onClick={handleSearchClick}>
          <Icon name="searchMobile" color={"#7D8C94"} />
          <Icon name="dropDownArrowMobile" color={"#7D8C94"} />
        </MobileSearchButton>
      </MobileLeftSection>

      <MobileRightSection>
        <MobileNavBarButtons>
          <Icon name="video" color={"#000C52"} />
        </MobileNavBarButtons>
        <MobileNavBarButtons>
          <NotificationButton onClick={handleNotificationClick}>
            <NotificationBadge>
              <Icon name="bell" color={"#000C52"} className="bell-icon" />
              <div className="badge">
                <span className="badge-text">01</span>
              </div>
            </NotificationBadge>
          </NotificationButton>
        </MobileNavBarButtons>

        <UserAvatar>
          <Avatar>
            <span className="avatar-text">AB</span>
          </Avatar>
          <DropDownIcon>
            <Icon name="dropDownArrow" color={"#4C5153"} />
          </DropDownIcon>
        </UserAvatar>
      </MobileRightSection>

      {/* DESKTOP/TABLET LAYOUT */}
      <DesktopLeftSection>
        <Logo>
          <PsicoManagerLogo size={137} />
        </Logo>

        <Divider />

        <SearchContainer>
          <Icon name="search" color={"#7D8C94"} />
          <SearchInput placeholder="Buscar cliente" />
          <Icon name="chevronDown" color={"#7D8C94"} />
        </SearchContainer>
      </DesktopLeftSection>

      <DesktopRightSection>
        <NavbarButton onClick={handleVideoClick}>
          <Icon name="video" color={"#000C52"} />
        </NavbarButton>

        <NotificationButton onClick={handleNotificationClick}>
          <NotificationBadge>
            <Icon name="bell" color={"#000C52"} className="bell-icon" />
            <div className="badge">
              <span className="badge-text">01</span>
            </div>
          </NotificationBadge>
        </NotificationButton>

        <UserAvatar>
          <Avatar>
            <span className="avatar-text">AB</span>
          </Avatar>
          <DropDownIcon>
            <Icon name="dropDownArrow" color={"#4C5153"} />
          </DropDownIcon>
        </UserAvatar>
      </DesktopRightSection>
    </NavbarContainer>
  );
};
