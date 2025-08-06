// import React, { useState } from "react";
// import axios from "axios";
// import { Box, Button, TextField, Typography, Paper, Alert } from "@mui/material";
// import { AUTH_ENDPOINTS } from "../mocks/API"; // Adjust path as needed

// const HEADER_BG = "#FFF7ED";
// const ACCENT_COLOR = "#EA580C";
// const TEXT_PRIMARY = "#1C1917";
// const TEXT_SECONDARY = "#78716C";
// const BORDER_COLOR = "#FED7AA";

// export default function Login({ onLoginSuccess }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [errorMsg, setErrorMsg] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrorMsg("");
//     setLoading(true);

//     try {
//       // Sending POST request to the backend login endpoint
//       const res = await axios.post(
//         `${AUTH_ENDPOINTS.LOGIN}/login`,
//         { email, password },
//         { headers: { "Content-Type": "application/json" } }
//       );

//       const userData = res.data;

//       // --- PATCH: Add "role": "employee" for employee response without a role ---
//       if (!userData.role && (userData._class || "").toLowerCase().includes("employee")) {
//         userData.role = "employee";
//       }

//       sessionStorage.setItem("user", JSON.stringify(userData));

//       if (onLoginSuccess) {
//         onLoginSuccess(userData);
//       }
//     } catch (error) {
//       if (error.response) {
//         setErrorMsg(error.response.data?.message || "Login failed");
//       } else {
//         setErrorMsg("Failed to connect to server");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         minWidth: "100vw",
//         bgcolor: HEADER_BG,
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         justifyContent: "center",
//         px: 2,
//       }}
//     >
//       <Paper
//         elevation={3}
//         sx={{
//           p: 5,
//           borderRadius: 3,
//           maxWidth: 350,
//           width: "100%",
//           border: `1px solid ${BORDER_COLOR}`,
//           background: "#fff",
//         }}
//       >
//         <Typography
//           variant="h5"
//           sx={{
//             mb: 2,
//             fontWeight: 700,
//             color: TEXT_PRIMARY,
//             letterSpacing: 0.5,
//             textAlign: "center",
//           }}
//         >
//           Sign In
//         </Typography>
//         {errorMsg && (
//           <Alert severity="error" sx={{ mb: 2 }}>
//             {errorMsg}
//           </Alert>
//         )}
//         <Box component="form" noValidate autoComplete="off" onSubmit={handleSubmit}>
//           <TextField
//             fullWidth
//             label="Email"
//             type="email"
//             margin="normal"
//             variant="outlined"
//             InputLabelProps={{ style: { color: TEXT_SECONDARY } }}
//             InputProps={{ style: { color: TEXT_PRIMARY } }}
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             disabled={loading}
//           />
//           <TextField
//             fullWidth
//             label="Password"
//             type="password"
//             margin="normal"
//             variant="outlined"
//             InputLabelProps={{ style: { color: TEXT_SECONDARY } }}
//             InputProps={{ style: { color: TEXT_PRIMARY } }}
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             disabled={loading}
//           />
//           <Button
//             variant="contained"
//             color="primary"
//             fullWidth
//             type="submit"
//             sx={{
//               mt: 3,
//               py: 1.5,
//               background: ACCENT_COLOR,
//               ":hover": { background: "#d14d0a" },
//               fontSize: 16,
//             }}
//             disabled={loading || !email || !password}
//           >
//             {loading ? "Signing in..." : "Sign In"}
//           </Button>
//         </Box>
//       </Paper>
//     </Box>
//   );
// }
import React, { useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Alert,
  Avatar,
  Fade,
  Slide,
  Zoom,
  CircularProgress,
  InputAdornment,
  IconButton,
  Grow,
  Collapse
} from "@mui/material";
import {
  Email,
  Lock,
  Visibility,
  VisibilityOff,
  PersonOutline,
  LockOpen
} from "@mui/icons-material";
import { AUTH_ENDPOINTS } from "../mocks/API";

const HEADER_BG = "linear-gradient(135deg, #eaba66ff 0%, #dc830fff 100%)";
const ACCENT_COLOR = "#e59a2aff";
const TEXT_PRIMARY = "#1C1917";
const TEXT_SECONDARY = "#78716C";
const CARD_BG = "rgba(255, 255, 255, 0.95)";

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [errorType, setErrorType] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setErrorType("");
    setLoading(true);

    try {
      const res = await axios.post(
        `${AUTH_ENDPOINTS.LOGIN}/login`,
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      const userData = res.data;

      if (!userData.role && (userData._class || "").toLowerCase().includes("employee")) {
        userData.role = "employee";
      }

      sessionStorage.setItem("user", JSON.stringify(userData));

      if (onLoginSuccess) {
        onLoginSuccess(userData);
      }
    } catch (error) {
      if (error.response) {
        const errorMessage = error.response.data?.message || "Login failed";
        const status = error.response.status;
        
        // Handle specific error cases
        if (status === 404 || errorMessage.toLowerCase().includes("user not found") || 
            errorMessage.toLowerCase().includes("email not found") ||
            errorMessage.toLowerCase().includes("invalid email")) {
          setErrorMsg("Email not found. Please check your email address.");
          setErrorType("email");
        } else if (status === 401 || errorMessage.toLowerCase().includes("password") ||
                   errorMessage.toLowerCase().includes("invalid credentials") ||
                   errorMessage.toLowerCase().includes("incorrect")) {
          setErrorMsg("Password is incorrect. Please try again.");
          setErrorType("password");
        } else {
          setErrorMsg(errorMessage);
          setErrorType("general");
        }
      } else {
        setErrorMsg("Failed to connect to server. Please check your internet connection.");
        setErrorType("network");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (errorType === "email") {
      setErrorMsg("");
      setErrorType("");
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (errorType === "password") {
      setErrorMsg("");
      setErrorType("");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        minWidth: "100vw",
        background: HEADER_BG,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated background elements */}
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          left: "10%",
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.1)",
          animation: "float 6s ease-in-out infinite",
          "@keyframes float": {
            "0%, 100%": { transform: "translateY(0px)" },
            "50%": { transform: "translateY(-20px)" },
          },
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: "60%",
          right: "15%",
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.08)",
          animation: "float 4s ease-in-out infinite reverse",
        }}
      />

      <Fade in={mounted} timeout={1000}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Zoom in={mounted} timeout={1200}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: "rgba(255, 255, 255, 0.2)",
                mx: "auto",
                mb: 2,
                backdropFilter: "blur(10px)",
                border: "2px solid rgba(255, 255, 255, 0.3)",
              }}
            >
              <LockOpen sx={{ fontSize: 40, color: "white" }} />
            </Avatar>
          </Zoom>
          <Slide direction="down" in={mounted} timeout={800}>
            <Typography
              variant="h3"
              sx={{
                color: "white",
                fontWeight: 300,
                letterSpacing: 2,
                textShadow: "0 2px 10px rgba(0,0,0,0.3)",
              }}
            >
              Welcome Back
            </Typography>
          </Slide>
        </Box>
      </Fade>

      <Grow in={mounted} timeout={1500}>
        <Paper
          elevation={24}
          sx={{
            p: 4,
            borderRadius: 4,
            maxWidth: 420,
            width: "100%",
            background: CARD_BG,
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "4px",
              background: "linear-gradient(90deg, #ebc481ff 0%, #d99827ff 100%)",
            },
          }}
        >
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Avatar
              sx={{
                width: 60,
                height: 60,
                bgcolor: ACCENT_COLOR,
                mx: "auto",
                mb: 2,
              }}
            >
              <PersonOutline sx={{ fontSize: 30 }} />
            </Avatar>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 600,
                color: TEXT_PRIMARY,
                letterSpacing: 0.5,
                background: "linear-gradient(45deg, #dba253ff 30%, #e49917ff 90%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Sign In
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: TEXT_SECONDARY, mt: 1 }}
            >
              Enter your credentials to access your account
            </Typography>
          </Box>

          <Collapse in={!!errorMsg} timeout={300}>
            <Alert 
              severity={errorType === "email" ? "warning" : errorType === "password" ? "error" : "error"}
              sx={{ 
                mb: 2,
                borderRadius: 2,
                "& .MuiAlert-icon": {
                  fontSize: "1.5rem"
                }
              }}
              variant="filled"
            >
              {errorMsg}
            </Alert>
          </Collapse>

          <Box component="form" noValidate autoComplete="off" onSubmit={handleSubmit}>
            <Slide direction="right" in={mounted} timeout={600}>
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                margin="normal"
                variant="outlined"
                value={email}
                onChange={handleEmailChange}
                required
                disabled={loading}
                error={errorType === "email"}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: TEXT_SECONDARY }} />
                    </InputAdornment>
                  ),
                  sx: {
                    borderRadius: 2,
                    "& .MuiOutlinedInput-root": {
                      "&:hover fieldset": {
                        borderColor: ACCENT_COLOR,
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: ACCENT_COLOR,
                      },
                    },
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "&:hover fieldset": {
                      borderColor: ACCENT_COLOR,
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: ACCENT_COLOR,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: ACCENT_COLOR,
                  },
                }}
              />
            </Slide>

            <Slide direction="left" in={mounted} timeout={800}>
              <TextField
                fullWidth
                label="Password"
                type={showPassword ? "text" : "password"}
                margin="normal"
                variant="outlined"
                value={password}
                onChange={handlePasswordChange}
                required
                disabled={loading}
                error={errorType === "password"}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ color: TEXT_SECONDARY }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleClickShowPassword}
                        edge="end"
                        disabled={loading}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                  sx: {
                    borderRadius: 2,
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "&:hover fieldset": {
                      borderColor: ACCENT_COLOR,
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: ACCENT_COLOR,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: ACCENT_COLOR,
                  },
                }}
              />
            </Slide>

            <Zoom in={mounted} timeout={1000}>
              <Button
                variant="contained"
                fullWidth
                type="submit"
                disabled={loading || !email || !password}
                sx={{
                  mt: 4,
                  py: 1.8,
                  borderRadius: 3,
                  fontSize: 16,
                  fontWeight: 600,
                  background: loading ? "rgba(234, 179, 102, 0.6)" : "linear-gradient(45deg, #eac566ff 30%, #d18529ff 90%)",
                  boxShadow: "0 4px 20px rgba(234, 179, 102, 0.3)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background: loading ? "rgba(234, 190, 102, 0.6)" : "linear-gradient(45deg, #d8a85aff 30%, #ea8f33ff 90%)",
                    transform: loading ? "none" : "translateY(-2px)",
                    boxShadow: loading ? "0 4px 20px rgba(234, 186, 102, 0.3)" : "0 6px 25px rgba(209, 131, 23, 0.4)",
                  },
                  "&:active": {
                    transform: loading ? "none" : "translateY(0px)",
                  },
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {loading ? (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <CircularProgress size={20} sx={{ color: "white" }} />
                    <span>Signing in...</span>
                  </Box>
                ) : (
                  "Sign In"
                )}
              </Button>
            </Zoom>
          </Box>

          <Box sx={{ textAlign: "center", mt: 3 }}>
            <Typography
              variant="body2"
              sx={{ color: TEXT_SECONDARY }}
            >
              Secure login powered by your organization
            </Typography>
          </Box>
        </Paper>
      </Grow>
    </Box>
  );
}