import React, { useState } from "react";
import { Input, Button } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { auth } from "../config/api";
import { showError, showWarning, showSuccess, showFieldError, showApiError } from "../utils/notifications";
import "./LoginForm.css";
import dumbbell from "../assets/dumbbell.png";

const LoginForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    if (!formData.username.trim()) {
      showFieldError("Nom d'utilisateur/Email", "Veuillez entrer votre nom d'utilisateur ou email");
      return false;
    }
    if (!formData.password.trim()) {
      showFieldError("Mot de passe", "Veuillez entrer votre mot de passe");
      return false;
    }
    return true;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    
    try {
      await auth.login(formData.username, formData.password);
      showSuccess("Connexion réussie", "Redirection vers le dashboard...");
      
      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
      
    } catch (error) {
      // Vérifier si c'est une erreur de vérification email
      let requiresVerification = false;
      let userEmail = null;
      
      if (error.message && (error.message.includes("vérifié") || error.message.includes("vérification"))) {
        requiresVerification = true;
        userEmail = formData.username.includes("@") ? formData.username : null;
      }
      
      // Si une vérification est requise, rediriger vers la page de vérification
      if (requiresVerification && userEmail) {
        localStorage.setItem("pending_verification_email", userEmail);
        showWarning("Email non vérifié", error.message || "Votre email n'est pas vérifié. Veuillez vérifier votre boîte de réception.");
        setTimeout(() => {
          navigate("/verify-email", { state: { email: userEmail } });
        }, 2000);
        return;
      }
      
      // Utiliser le système de notifications centralisé
      showApiError(error, "Erreur lors de la connexion. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="logo-pro">
          <img src={dumbbell} alt="Moovly Logo" className="logo1" />
        </div>
        <h1 className="login-title">Moovly</h1>
        <p className="login-subtitle">Connectez-vous à votre compte</p>

        <Input
          size="large"
          placeholder="Nom d'utilisateur ou Email"
          prefix={<UserOutlined />}
          className="login-input"
          value={formData.username}
          onChange={(e) => handleInputChange("username", e.target.value)}
          onKeyPress={handleKeyPress}
        />
        
        <Input.Password
          size="large"
          placeholder="Mot de passe"
          prefix={<LockOutlined />}
          className="login-input"
          value={formData.password}
          onChange={(e) => handleInputChange("password", e.target.value)}
          onKeyPress={handleKeyPress}
        />

        <Button 
          type="primary" 
          size="large"  
          className="login-btn"
          onClick={handleLogin}
          loading={loading}
        >
          {loading ? "Connexion en cours..." : "Se connecter"}
        </Button>

        <p className="login-text">
          Pas encore de compte ? <a href="#" onClick={() => navigate("/")}>S'inscrire</a>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
