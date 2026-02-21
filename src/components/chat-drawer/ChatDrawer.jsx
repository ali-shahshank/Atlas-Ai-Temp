import "./ChatDrawer.css";
import * as React from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import List from "@mui/material/List";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ChatWindow from "../../pages/chat-window/ChatWindow";
import AccountMenu from "../account-menu/AccountMenu";

const drawerWidth = "256px";

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));

export default function MiniDrawer() {
  const theme = useTheme();
  const [open, setOpen] = React.useState(true);
  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  return (
    <Box sx={{ display: "flex", height: "auto" }} id="primary-container">
      <CssBaseline />
      <Drawer
        variant="permanent"
        open={open}
        sx={{
          "& .MuiDrawer-paper": {
            backgroundColor: "#0e0e0e",
            p: "16px",
          },
        }}
      >
        {/* Header */}
        <DrawerHeader
          sx={{
            p: 0,
            mb: "48px",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {open ? (
            <>
              <div className="container-fluid" id="sidebar-logo-container">
                <a href="/">
                  <img src="/Atlas-Logo.png" alt="" />
                </a>
              </div>
              <IconButton
                onClick={handleDrawerClose}
                sx={{
                  justifyContent: "initial",
                  color: "white",
                }}
              >
                <ChevronLeftIcon />
              </IconButton>
            </>
          ) : (
            <IconButton
              onClick={handleDrawerOpen}
              sx={{
                justifyContent: "center",
                alignItems: "center",
                color: "white",
              }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </DrawerHeader>

        {/* List One */}
        <List sx={{}}>
          {["New Chat", "Search"].map((text, index) => (
            <ListItem key={text} disablePadding sx={{ display: "block" }}>
              <ListItemButton
                sx={[
                  {
                    py: "8px",
                    px: "16px",
                    borderRadius: "8px",
                    "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.06)" },
                  },
                  open
                    ? { justifyContent: "initial" }
                    : {
                        justifyContent: "center",
                        "&:hover": { backgroundColor: "transparent" },
                      },
                ]}
              >
                <ListItemIcon
                  sx={[
                    { minWidth: 0, justifyContent: "center" },
                    open ? { mr: 2 } : { mr: "auto" },
                  ]}
                >
                  {index % 2 === 0 ? (
                    <i className="bi bi-pencil-square text-light fs-5"></i>
                  ) : (
                    <i className="bi bi-search text-light fs-5"></i>
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={text}
                  sx={{
                    opacity: open ? 1 : 0,
                    pointerEvents: open ? "auto" : "none",
                    transition: "opacity 0.2s ease",
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider
          sx={{ mb: "48px", backgroundColor: "rgba(255,255,255,0.2)" }}
        />
        {/* Second List */}
        <List
          sx={{
            mb: "48px",
            height: "100%",
            overflow: "auto",
          }}
        >
          {["Random Chat 1", "Random Chat 2", "Random Chat 3"].map((text) => (
            <ListItem key={text} disablePadding sx={{ display: "block" }}>
              <ListItemButton
                sx={[
                  {
                    px: "16px",
                    py: "8px",
                    borderRadius: "8px",
                    "&:hover": {
                      backgroundColor: "rgba(255, 255, 255, 0.06)",
                    },
                  },
                  open
                    ? { justifyContent: "initial" }
                    : {
                        justifyContent: "center",
                        "&:hover": { backgroundColor: "transparent" },
                      },
                ]}
              >
                <ListItemText
                  primary={text}
                  sx={{
                    opacity: open ? 1 : 0,
                    pointerEvents: open ? "auto" : "none",
                    transition: "opacity 0.2s ease",
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Divider />

        {/* Pass sidebar state to AccountMenu */}
        <AccountMenu open={open} />
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{ flexGrow: 1, py: "24px", px: "24px" }}
        id="chat-box"
      >
        <div className="container-fluid">
          <ChatWindow />
        </div>
      </Box>
    </Box>
  );
}
