import React from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Card,
  MenuItem,
  Select,
  FormHelperText,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setAccountDetails, setUserRole } from "../../redux/actions";
import HeroLogo from "../../assets/logos/heroLogo.svg";
import AtgeirLogo from "../../assets/logos/Atgeir-New-Logo_Dark.svg";
import Google_Cloud from "../../assets/logos/Google_Cloud.png"

export default function HeroLoginScreen() {
  const [emailError, setEmailError] = React.useState(false);
  const [emailErrorMessage, setEmailErrorMessage] = React.useState("");
  const [passwordError, setPasswordError] = React.useState(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = React.useState("");
  const [submitError, setSubmitError] = React.useState(false);
  const [SubmitErrorMessage, setSubmitErrorMessage] = React.useState("");
  const [loader, setLoader] = React.useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateInputs()) return;
    setLoader(true);

    let email = e.target.email.value.toLowerCase().trim();
    let password = e.target.password.value;

    // Call Login API
    try {
      const response = await fetch(
        "https://hero-gateway-24k45wua.uc.gateway.dev/user-login-manager-hero",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": "AIzaSyDGP8qeLR39761Y-GTkE5DTyZ8V6duaTGU",
          },
          body: JSON.stringify({ Email: email, Password: password }),
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();

      if (
        data &&
        typeof data === "object" &&
        (data.status || "").toLowerCase().includes("login successful") &&
        data.account_type
      ) {
        const accountType = (data.account_type || "").toLowerCase();

        dispatch(
          setAccountDetails({
            email,
            user_id: data.user_id,
            account_type: accountType,
          })
        );
        dispatch(setUserRole(accountType));
        navigate("/main");
      } else {
        setSubmitError(true);
        setSubmitErrorMessage(
          data?.status || "Please enter valid account details."
        );
      }
    } catch (err) {
      setSubmitError(true);
      setSubmitErrorMessage("Login failed. Please try again.");
    } finally {
      setLoader(false);
    }
  };

  const validateInputs = () => {
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    let isValid = true;

    if (!email.value || !/\S+@\S+\.\S+/.test(email.value)) {
      setEmailError(true);
      setEmailErrorMessage("Please enter a valid email address.");
      isValid = false;
    } else {
      setEmailError(false);
      setEmailErrorMessage("");
    }

    if (!password.value || password.value.length < 6) {
      setPasswordError(true);
      setPasswordErrorMessage("Please Enter Valid Password");
      isValid = false;
    } else {
      setPasswordError(false);
      setPasswordErrorMessage("");
    }

    setSubmitError(false);
    setSubmitErrorMessage("");
    return isValid;
  };

  return (
<Box
  sx={{
    backgroundImage: "url('/login-background-image.png')",
    backgroundSize: "cover",          // Ensures background covers entire screen
    backgroundPosition: "center",     // Keeps it centered
    backgroundRepeat: "no-repeat",    // No tiling
    width: "100vw",                   // Full viewport width
    height: "100vh",                  // Full viewport height
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",       // Push form to right side
  }}
>
  <Grid container sx={{ height: "100%" }}>
    {/* Left Section (background only, no content) */}
    <Grid item xs={false} md={7} />

    {/* Right Side with Form */}
    <Grid
      item
      xs={12}
      md={5}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2, // padding for small screens
      }}
    >
      <form onSubmit={handleSubmit} style={{ width: "100%", maxWidth: 400 }}>
        <Card
          sx={{
            p: 4,
            borderRadius: 3,
            boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column",
            gap: 2,
            backgroundColor: "#fff",
          }}
        >
          {/* Logo + Heading */}
          <Box sx={{ textAlign: "left", mb: 2 }}>
            <Box
              component="img"
              src={HeroLogo}
              alt="Hero Logo"
              sx={{ height: 80 }}
            />
            <Typography variant="h5" fontWeight={600} mt={1}>
              Sign in
            </Typography>
          </Box>

          {/* Email */}
          <TextField
            id="email"
            name="email"
            fullWidth
            placeholder="Username / Email ID"
            variant="outlined"
            error={emailError}
            helperText={emailError && emailErrorMessage}
          />

          {/* Password */}
          <TextField
            id="password"
            name="password"
            fullWidth
            placeholder="Password"
            variant="outlined"
            type="password"
            error={passwordError}
            helperText={passwordError && passwordErrorMessage}
          />

          {/* Submit Button */}
          <Button
            fullWidth
            type="submit"
            disabled={loader}
            onClick={validateInputs}
            sx={{
              mt: 2,
              backgroundColor: "#c0c0c0",
              borderRadius: "50px",
              color: "#000",
              fontWeight: 600,
              textTransform: "none",
              py: 1.2,
              "&:hover": {
                backgroundColor: "#b5b5b5",
              },
            }}
          >
            {loader ? "Logging in..." : "Login"}
          </Button>

          {/* Error Message */}
          {submitError && (
            <FormHelperText error>{SubmitErrorMessage}</FormHelperText>
          )}

          {/* Footer Logos */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mt: 4,
            }}
          >
            <Box component="img" src={AtgeirLogo} alt="ATGEIR" sx={{ height: 30 }} />
            <Box
              component="img"
              src={Google_Cloud}
              alt="Google Cloud Partner"
              sx={{ height: 35 }}
            />
          </Box>
        </Card>
      </form>
    </Grid>
  </Grid>
</Box>


    //  <Box
    //   sx={{
    //     backgroundImage: "url('/landingImage.jpg')",
    //     backgroundSize: "cover",
    //     backgroundPosition: "center",
    //     width: "100%",
    //     height: "100vh",
    //     display: "flex",
    //     alignItems: "center",
    //     justifyContent: "center",
    //   }}
    // >
    //   <Grid
    //     item
    //     xs={12}
    //     md={5}
    //     sx={{
    //       display: "flex",
    //       alignItems: "center",
    //       justifyContent: "flex-end",
    //       backgroundColor: "#f6f9fc",
    //     }}
    //   >
    //     <form onSubmit={handleSubmit} style={{ width: "100%", maxWidth: 400 }}>
    //       <Card
    //         sx={{
    //           p: 4,
    //           borderRadius: 2,
    //           boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
    //           display: "flex",
    //           flexDirection: "column",
    //           gap: 2,
    //           backgroundColor: "#fff",
    //         }}
    //       >
    //         <Box sx={{ textAlign: "left" }}>
    //           <Box
    //             component="img"
    //             src="/logo.png"
    //             alt="Hero Logo"
    //             sx={{ height: 40, mb: 2 }}
    //           />
    //           <Typography variant="h5" fontWeight={600}>
    //             Sign in
    //           </Typography>
    //         </Box>

    //         <TextField
    //           id="email"
    //           name="email"
    //           fullWidth
    //           placeholder="Username / Email id"
    //           variant="outlined"
    //           error={emailError}
    //           helperText={emailError && emailErrorMessage}
    //         />
    //         <TextField
    //           id="password"
    //           name="password"
    //           fullWidth
    //           placeholder="Password"
    //           variant="outlined"
    //           type="password"
    //           error={passwordError}
    //           helperText={passwordError && passwordErrorMessage}
    //         />

    //         <Button
    //           fullWidth
    //           variant="contained"
    //           type="submit"
    //           disabled={loader}
    //           sx={{
    //             mt: 1,
    //             backgroundColor: "#dcdcdc",
    //             color: "#000",
    //             fontWeight: 500,
    //             textTransform: "none",
    //             "&:hover": {
    //               backgroundColor: "#c0c0c0",
    //             },
    //           }}
    //         >
    //           {loader ? "Logging in..." : "Login"}
    //         </Button>

    //         {submitError && (
    //           <FormHelperText error>{SubmitErrorMessage}</FormHelperText>
    //         )}

    //         <Box
    //           sx={{
    //             display: "flex",
    //             justifyContent: "space-between",
    //             alignItems: "center",
    //             mt: 4,
    //           }}
    //         >
    //           <Box
    //             component="img"
    //             src="/atgeir.png"
    //             alt="ATGEIR"
    //             sx={{ height: 28 }}
    //           />
    //           <Box
    //             component="img"
    //             src="/google-cloud.png"
    //             alt="Google Cloud Partner"
    //             sx={{ height: 28 }}
    //           />
    //         </Box>
    //       </Card>
    //     </form>
    //   </Grid>
    // </Box>
  );
}