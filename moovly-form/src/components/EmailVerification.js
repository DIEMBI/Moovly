import React, { useState, useEffect } from "react";
import { Input, Button, Typography, Space, Card } from "antd";
import { MailOutlined, SafetyOutlined, ReloadOutlined } from "@ant-design/icons";
import { auth } from "../config/api";
import { showError, showWarning, showSuccess, showFieldError, showApiError } from "../utils/notifications";
import { useNavigate, useLocation } from "react-router-dom";
import "./RegisterForm.css";
import dumbbell from "../assets/dumbbell.png";

const { Title, Text } = Typography;

const EmailVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    // Récupérer l'email depuis l'état de navigation ou les paramètres
    const emailFromState = location.state?.email;
    const emailFromStorage = localStorage.getItem("pending_verification_email");
    
    if (emailFromState) {
      setEmail(emailFromState);
      localStorage.setItem("pending_verification_email", emailFromState);
    } else if (emailFromStorage) {
      setEmail(emailFromStorage);
    } else {
      // Si pas d'email, rediriger vers l'inscription
      showWarning("Email non trouvé", "Aucun email trouvé. Veuillez vous inscrire.");
      navigate("/");
    }
  }, [location, navigate]);

  const handleCodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setCode(value);
  };

  const handleVerify = async () => {
    if (!code || code.length !== 6) {
      showFieldError("Code de vérification", "Veuillez entrer un code de 6 chiffres");
      return;
    }

    if (!email) {
      showError("Email non trouvé", "Email non trouvé. Veuillez vous réinscrire.");
      navigate("/");
      return;
    }

    setLoading(true);
    try {
      const response = await auth.verifyEmail(email, code);
      showSuccess("Email vérifié", "Email vérifié avec succès ! Redirection vers le dashboard...");
      
      // Nettoyer l'email en attente
      localStorage.removeItem("pending_verification_email");
      
      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (error) {
      showApiError(error, "Code de vérification incorrect. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!email) {
      showError("Email non trouvé", "Email non trouvé.");
      return;
    }

    setResending(true);
    try {
      await auth.resendVerificationCode(email);
      showSuccess("Code renvoyé", "Un nouveau code de vérification a été envoyé à votre adresse email.");
    } catch (error) {
      showApiError(error, "Erreur lors de l'envoi du code. Veuillez réessayer.");
    } finally {
      setResending(false);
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
          Vérifiez votre adresse email pour finaliser votre inscription.
        </p>
      </div>

      <div className="right-section">
        <Card style={{ maxWidth: 500, margin: "0 auto" }}>
          <Space direction="vertical" size="large" style={{ width: "100%" }}>
            <div style={{ textAlign: "center" }}>
              <SafetyOutlined style={{ fontSize: 48, color: "#1890ff", marginBottom: 16 }} />
              <Title level={3}>Vérification de l'email</Title>
              <Text type="secondary">
                Un code de vérification a été envoyé à :
              </Text>
              <br />
              <Text strong style={{ fontSize: 16, color: "#1890ff" }}>
                {email}
              </Text>
            </div>

            <div>
              <Text strong style={{ marginBottom: 8, display: "block" }}>
                Code de vérification (6 chiffres)
              </Text>
              <Input
                size="large"
                placeholder="000000"
                prefix={<SafetyOutlined />}
                value={code}
                onChange={handleCodeChange}
                maxLength={6}
                style={{
                  textAlign: "center",
                  fontSize: 24,
                  letterSpacing: 8,
                  fontWeight: "bold",
                }}
                onPressEnter={handleVerify}
              />
              <Text type="secondary" style={{ fontSize: 12, marginTop: 8, display: "block" }}>
                Le code est valide pendant 15 minutes
              </Text>
            </div>

            <Button
              type="primary"
              size="large"
              block
              onClick={handleVerify}
              loading={loading}
              style={{ height: 48 }}
            >
              {loading ? "Vérification en cours..." : "Vérifier"}
            </Button>

            <div style={{ textAlign: "center" }}>
              <Text type="secondary" style={{ display: "block", marginBottom: 8 }}>
                Vous n'avez pas reçu le code ?
              </Text>
              <Button
                type="link"
                icon={<ReloadOutlined />}
                onClick={handleResendCode}
                loading={resending}
                style={{ padding: 0 }}
              >
                {resending ? "Envoi en cours..." : "Renvoyer le code"}
              </Button>
            </div>

            <div style={{ textAlign: "center", marginTop: 16 }}>
              <Text type="secondary">
                Déjà vérifié ?{" "}
                <a href="#" onClick={() => navigate("/login")}>
                  Se connecter
                </a>
              </Text>
            </div>
          </Space>
        </Card>
      </div>
    </div>
  );
};

export default EmailVerification;

