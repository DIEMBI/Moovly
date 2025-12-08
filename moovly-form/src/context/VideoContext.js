import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../config/api";
import { message } from "antd";

export const VideoContext = createContext();

export const VideoProvider = ({ children }) => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Charger les vidéos depuis l'API
  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const videosData = await api.get("/videos");
      setVideos(videosData);
    } catch (error) {
      message.error("Erreur lors du chargement des vidéos");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const addVideo = async (video) => {
    try {
      // Transformer les champs camelCase en snake_case pour le backend
      const videoData = {
        title: video.title,
        instructor: video.instructor,
        category: video.category,
        youtube_url: video.youtubeUrl || video.youtube_url,
        thumbnail: video.thumbnail,
        status: video.status || 'published',
        is_exclusive: video.is_exclusive || false,
      };
      const response = await api.post("/videos", videoData);
      const newVideo = response.video || response;
      setVideos((prev) => [...prev, newVideo]);
      message.success("Vidéo ajoutée avec succès");
      return newVideo;
    } catch (error) {
      message.error(error.message || "Erreur lors de l'ajout de la vidéo");
      throw error;
    }
  };

  const editVideo = async (id, updatedVideo) => {
    try {
      // Transformer les champs camelCase en snake_case pour le backend
      const videoData = {
        title: updatedVideo.title,
        instructor: updatedVideo.instructor,
        category: updatedVideo.category,
        youtube_url: updatedVideo.youtubeUrl || updatedVideo.youtube_url,
        thumbnail: updatedVideo.thumbnail,
        status: updatedVideo.status,
        is_exclusive: updatedVideo.is_exclusive,
      };
      const response = await api.put(`/videos/${id}`, videoData);
      const editedVideo = response.video || response;
      setVideos((prev) => prev.map((v) => (v.id === id ? editedVideo : v)));
      message.success("Vidéo modifiée avec succès");
      return editedVideo;
    } catch (error) {
      message.error(error.message || "Erreur lors de la modification");
      throw error;
    }
  };

  const deleteVideo = async (id) => {
    try {
      console.log('🗑️ Suppression de la vidéo ID:', id);
      
      // Vérifier que l'ID est valide
      if (!id) {
        throw new Error('ID de vidéo invalide');
      }
      
      const response = await api.delete(`/videos/${id}`);
      console.log('✅ Réponse de suppression:', response);
      
      // Filtrer la vidéo supprimée de la liste immédiatement pour un feedback visuel rapide
      setVideos((prev) => prev.filter((v) => {
        // Gérer les cas où l'ID peut être un string ou un number
        return String(v.id) !== String(id) && v.id !== id;
      }));
      
      message.success("Vidéo supprimée avec succès");
      
      // Recharger les vidéos pour s'assurer que tout est à jour
      await fetchVideos();
      
      return response;
    } catch (error) {
      console.error('❌ Erreur lors de la suppression:', error);
      console.error('Détails:', error.response?.data || error.message);
      
      // Ne pas afficher de message d'erreur ici car handleDelete le gère déjà
      // Mais on peut ajouter des détails pour le debug
      const errorMessage = error.response?.data?.message || error.message || "Erreur lors de la suppression";
      throw new Error(errorMessage);
    }
  };

  return (
    <VideoContext.Provider
      value={{
        videos,
        loading,
        addVideo,
        editVideo,
        deleteVideo,
        setVideos,
        fetchVideos,
      }}
    >
      {children}
    </VideoContext.Provider>
  );
};

export const useVideos = () => {
  const context = useContext(VideoContext);
  if (!context) {
    throw new Error("useVideos doit être utilisé à l'intérieur de VideoProvider");
  }
  return context;
};
