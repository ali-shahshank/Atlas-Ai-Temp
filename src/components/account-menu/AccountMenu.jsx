import * as React from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import PersonAdd from "@mui/icons-material/PersonAdd";
import Settings from "@mui/icons-material/Settings";
import Logout from "@mui/icons-material/Logout";
import { ListItemButton, ListItemText } from "@mui/material";

export default function AccountMenu({ open }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const menuOpen = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <React.Fragment>
      <Box
        sx={[
          {
            display: "flex",
            justifyContent: "initial",
            alignItems: "center",

            m: 0,
            p: 0,
          },
          open
            ? { justifyContent: "initial", alignItems: "center" }
            : {
                justifyContent: "center",
                alignItems: "center",
              },
        ]}
      >
        <ListItemButton
          onClick={handleClick}
          sx={[
            {
              borderRadius: "16px",
              justifyContent: open ? "flex-start" : "center",
              "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.06)" },
            },
            open
              ? {
                  border: "1px solid rgba(255,255,255,0.2)",
                  m: 0,
                  p: 1,
                }
              : {
                  border: "none",
                  "&:hover": { backgroundColor: "transparent" },
                  m: 0,
                  p: 1,
                },
          ]}
        >
          <Tooltip title="Account settings">
            <Avatar sx={{ width: 40, height: 40, mx: 1, bgcolor: "#542cf1" }}>
              M
            </Avatar>
          </Tooltip>

          {open ? (
            <ListItemText>
              User Name <br />
              <small>test@example.com</small>
            </ListItemText>
          ) : null}
        </ListItemButton>
      </Box>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={menuOpen}
        onClose={handleClose}
        onClick={handleClose}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              p: "12px",
              color: "white",
              bgcolor: "#121212",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              borderRadius: "16px",
              overflow: "visible",
              filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
              mb: 2,
              width: "100%",
              maxWidth: open ? "220px" : "220px",
              "& .MuiAvatar-root": {
                width: 40,
                height: 40,
                ml: -0.5,
                mr: 1,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: "center", vertical: "bottom" }}
        anchorOrigin={{ horizontal: "center", vertical: "top" }}
      >
        <MenuItem
          onClick={handleClose}
          sx={{
            px: "12px",
            py: "8px",
            borderRadius: "8px",
            "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
          }}
        >
          <ListItemIcon sx={{ color: "white" }}>
            <Settings fontSize="medium" />
          </ListItemIcon>
          Settings
        </MenuItem>
        <Divider sx={{ bgcolor: "white" }} />
        <MenuItem
          onClick={handleClose}
          sx={{
            px: "12px",
            py: "8px",
            borderRadius: "8px",
            "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
          }}
        >
          <ListItemIcon sx={{ color: "white" }}>
            <Logout fontSize="medium" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </React.Fragment>
  );
}
