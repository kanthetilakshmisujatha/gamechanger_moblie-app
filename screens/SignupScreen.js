import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import * as Animatable from "react-native-animatable";

const { width, height } = Dimensions.get("window");

const SignupScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleNext = () => {
    if (!email || !password) {
      alert("Please fill in all fields!");
      return;
    }
    navigation.navigate('MainTabs'); // Navigate to MainTabs instead of alert
  };

  return (
    <ImageBackground
      source={require("../assets/background2.mp4")} // Note: This should be an image, not a video file
      style={styles.background}
      blurRadius={6}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Animatable.Text animation="fadeInDown" style={styles.title}>
          Create Account
        </Animatable.Text>

        <Animatable.View animation="fadeInUp" delay={200} style={styles.inputContainer}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            placeholder="Enter your email"
            placeholderTextColor="#aaa"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={styles.input}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            placeholder="Enter your password"
            placeholderTextColor="#aaa"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />

          <TouchableOpacity onPress={() => alert("Forgot Password?")}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.nextButton} onPress={handleNext} activeOpacity={0.8}>
            <Text style={styles.nextButtonText}>Next ➜</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>← Back to Page</Text>
          </TouchableOpacity>
        </Animatable.View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.65)",
  },
  container: {
    width: "90%",
    backgroundColor: "rgba(0,0,0,0.65)",
    borderRadius: 25,
    padding: 25,
    shadowColor: "#96E660",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  title: {
    fontSize: 36,
    color: "#96E660",
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 25,
  },
  inputContainer: {
    width: "100%",
  },
  label: {
    color: "#96E660",
    fontWeight: "600",
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.1)",
    color: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#96E660",
  },
  forgotText: {
    color: "#ccc",
    textAlign: "right",
    fontSize: 14,
    marginBottom: 25,
  },
  nextButton: {
    backgroundColor: "#96E660",
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  nextButtonText: {
    color: "#091014",
    fontSize: 18,
    fontWeight: "bold",
  },
  backButton: {
    marginTop: 20,
    alignItems: "center",
  },
  backText: {
    color: "#96E660",
    fontWeight: "600",
  },
});

export default SignupScreen;