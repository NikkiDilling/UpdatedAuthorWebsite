"use client";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoodreads, faInstagram, faThreads } from '@fortawesome/free-brands-svg-icons';
import MenuIcon from '@mui/icons-material/Menu';
import classes from '../css/Header.module.scss';
import Navigation from './Navigation';
import Link from 'next/link';
import Image from 'next/image';
import logo from '../../public/assets/logo.webp';
import { Box, List, ListItem, ListItemButton, ListItemIcon, SwipeableDrawer, ListItemText } from '@mui/material';
import { useState, useRef } from 'react';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import MailIcon from '@mui/icons-material/Mail';
import ColorLensIcon from '@mui/icons-material/ColorLens';
import Face3Icon from '@mui/icons-material/Face3';
import CallIcon from '@mui/icons-material/Call';

export default function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);


  const toggleDrawer =
    (open: boolean) =>
      (event: React.KeyboardEvent | React.MouseEvent) => {
        if (
          event &&
          event.type === 'keydown' &&
          ((event as React.KeyboardEvent).key === 'Tab' ||
            (event as React.KeyboardEvent).key === 'Shift')
        ) {
          return;
        }

        setMenuOpen(open);
      };

  const getBurgerMenuIcon = (text: string) => {
    const srch = text.toLowerCase();
    switch (srch) {
      case 'books':
        return <MenuBookIcon />;
      case 'newsletter':
        return <MailIcon />;
      case 'art':
        return <ColorLensIcon />;
      case 'about':
        return <Face3Icon />;
      case 'contact':
        return <CallIcon />;
      default:
        return null;
    }
  };

  const list = () => (
    <Box
      sx={{ width: "100%" }}
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      <List>
        {['Books', 'Newsletter', 'Art', 'About', 'Contact'].map((text) => (
          <Link href={`/${text.toLowerCase()}`}
            key={text} className={classes.listItem}>
            <ListItem disablePadding >

              <ListItemButton>
                <ListItemIcon>
                  {getBurgerMenuIcon(text)}
                </ListItemIcon>

                <ListItemText primary={text} />

              </ListItemButton>

            </ListItem>
          </Link>
        ))}
      </List>
      {/*   <Divider />
      <List>
        {['All mail', 'Trash', 'Spam'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List> */}
    </Box>
  );

  return (
    <div className={classes.container} ref={headerRef}>

      <div className={classes.containerHeader}>
        <div className={classes.title}>
          <Link href="/" aria-label="Nicole D. Hansen, author - home">
            <Image src={logo} alt="" className={classes.logo} priority />
          </Link>
        </div>

        {/* Replace with burger menu on mobile! */}
        <div className={classes.navigation}>
          <Navigation />

        </div>

        <div className={classes.icons}>
          <a href='https://www.goodreads.com/author/show/71293043.Nicole_D_Hansen' target='_blank'>
            <FontAwesomeIcon
              icon={faGoodreads}
              className={classes.icon}
            />
          </a>

          <a href='https://www.instagram.com/ndhansen_' target='_blank'>
            <FontAwesomeIcon
              icon={faInstagram}
              className={classes.icon}
            />
          </a>

          {/*         <a href='https://www.tiktok.com/@nicole.writes5' target='_blank'>
          <FontAwesomeIcon
            icon={faTiktok}
            className={classes.icon}
          />
        </a>
        */}
          <a href='https://www.threads.net/@ndhansen_' target='_blank'>
            <FontAwesomeIcon
              icon={faThreads}
              className={classes.icon}
            />
          </a>

        </div>

        <div className={classes.burgerMenu}>
          <MenuIcon onClick={toggleDrawer(true)} style={{ cursor: 'pointer', marginLeft: "20px" }} />
          <SwipeableDrawer
            anchor={"right"}
            open={isMenuOpen}
            onClose={toggleDrawer(false)}
            onOpen={toggleDrawer(true)}
          >
            {list()}
          </SwipeableDrawer>
        </div>
      </div>
    </div>
  );
}