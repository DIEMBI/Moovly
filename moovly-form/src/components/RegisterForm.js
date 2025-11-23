import React, { useState } from "react";
import { Input, Button, Checkbox, Form } from "antd";
import { UserOutlined, MailOutlined, LockOutlined } from "@ant-design/icons";
import { auth } from "../config/api";
import { showError, showWarning, showSuccess, showFieldError, showApiError } from "../utils/notifications";
import "./RegisterForm.css";
import dumbbell from "../assets/dumbbell.png";
import { useNavigate } from "react-router-dom";

const RegisterForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    rememberMe: false
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    if (!formData.firstName.trim()) {
      showFieldError("Prénom", "Le prénom est requis");
      return false;
    }
    if (!formData.lastName.trim()) {
      showFieldError("Nom", "Le nom est requis");
      return false;
    }
    if (!formData.username.trim()) {
      showFieldError("Nom d'utilisateur", "Le nom d'utilisateur est requis");
      return false;
    }
    if (!formData.email.trim()) {
      showFieldError("Email", "L'email est requis");
      return false;
    }
    if (!formData.email.includes("@")) {
      showFieldError("Email", "Veuillez entrer un email valide (exemple: nom@email.com)");
      return false;
    }
    if (formData.password.length < 6) {
      showFieldError("Mot de passe", "Le mot de passe doit contenir au moins 6 caractères");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      showFieldError("Confirmation", "Les mots de passe ne correspondent pas. Veuillez vérifier.");
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    
    try {
      console.log('📤 Envoi de la requête d\'inscription...', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        username: formData.username,
        email: formData.email,
      });
      
      const response = await auth.register(formData);
      console.log('✅ Réponse complète reçue:', response);
      
      // Vérifier si requires_verification est présent (peut être true, 1, ou absent)
      const requiresVerification = response?.requires_verification === true || 
                                    response?.requires_verification === 1 ||
                                    (response?.message && response.message.includes('vérification'));
      
      console.log('🔍 requires_verification détecté:', requiresVerification);
      
      if (requiresVerification || !response?.token) {
        // Rediriger vers la page de vérification
        showSuccess("Inscription réussie", "Un code de vérification a été envoyé à votre email.");
        
        // Sauvegarder l'email pour la page de vérification
        localStorage.setItem("pending_verification_email", formData.email);
        
        console.log('🔄 Redirection vers /verify-email dans 2 secondes...');
        setTimeout(() => {
          try {
            navigate("/verify-email", { state: { email: formData.email } });
            console.log('✅ Navigation déclenchée');
          } catch (navError) {
            console.error('❌ Erreur lors de la navigation:', navError);
            // Fallback : utiliser window.location
            window.location.href = '/verify-email';
          }
        }, 2000);
      } else if (response?.token) {
        // Si un token est présent, l'utilisateur est déjà connecté (cas rare)
        showSuccess("Inscription réussie", "Redirection vers le dashboard...");
        
        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      } else {
        // Cas par défaut : rediriger vers la vérification
        console.log('⚠️  Réponse inattendue, redirection vers vérification par défaut');
        showSuccess("Inscription réussie", "Un code de vérification a été envoyé à votre email.");
        
        localStorage.setItem("pending_verification_email", formData.email);
        
        setTimeout(() => {
          navigate("/verify-email", { state: { email: formData.email } });
        }, 2000);
      }
      
    } catch (error) {
      console.error('❌ Erreur lors de l\'inscription:', error);
      console.error('Détails de l\'erreur:', {
        message: error.message,
        stack: error.stack,
        response: error.response
      });
      
      // Utiliser le système de notifications centralisé
      showApiError(error, "Erreur lors de l'inscription. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="left-section">
        <div className="logo-container">
          <img
            src={dumbbell}
            alt="Moovly Logo"
            className="logo"
          />
        </div>
        <h1 className="moovly-title">Moovly</h1>
        <p className="description">
          Moovly vous aide à rester en forme à la maison avec des séances rapides,
          sans matériel, adaptées à votre emploi du temps chargé.
        </p>
      </div>

      <div className="right-section">
        <h2 className="compte">Créez votre compte</h2>

        <Input 
          size="large" 
          placeholder="Prénom" 
          prefix={<UserOutlined />}
          value={formData.firstName}
          onChange={(e) => handleInputChange("firstName", e.target.value)}
        />
        
        <Input 
          size="large" 
          placeholder="Nom" 
          prefix={<UserOutlined />}
          value={formData.lastName}
          onChange={(e) => handleInputChange("lastName", e.target.value)}
        />
        
        <Input 
          size="large" 
          placeholder="Nom d'utilisateur" 
          prefix={<UserOutlined />}
          value={formData.username}
          onChange={(e) => handleInputChange("username", e.target.value)}
        />

        <Input
          size="large"
          type="email"
          placeholder="Email"
          prefix={<MailOutlined />}
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
        />

        <Input.Password
          size="large"
          placeholder="Mot de passe"
          prefix={<LockOutlined />}
          value={formData.password}
          onChange={(e) => handleInputChange("password", e.target.value)}
        />

        <Input.Password
          size="large"
          placeholder="Confirmez le mot de passe"
          prefix={<LockOutlined />}
          value={formData.confirmPassword}
          onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
        />

        <div className="remember-me">
          <Checkbox 
            checked={formData.rememberMe}
            onChange={(e) => handleInputChange("rememberMe", e.target.checked)}
          >
            Se souvenir de moi
          </Checkbox>
        </div>

        <Button 
          type="primary" 
          size="large" 
          className="register-btn"
          onClick={handleSubmit}
          loading={loading}
        >
          {loading ? "Inscription en cours..." : "S'inscrire"}
        </Button>

        <p className="login-text">
          Déjà membre ? <a href="#" onClick={() => navigate("/login")}>Se connecter</a>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
