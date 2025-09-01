import axios from "axios";

class ChatService {
  async uploadImages(formData, onUploadProgress) {
    let config = {
      method: "post",
      url: `https://hero-gateway-24k45wua.uc.gateway.dev/hero-upload-images`,
      headers: {
        // Let axios set Content-Type with boundary for FormData
        "Access-Control-Allow-Origin": "*",
        "X-API-Key": "AIzaSyDGP8qeLR39761Y-GTkE5DTyZ8V6duaTGU",
      },
      data: formData,
      onUploadProgress,
    };

    try {
      const response = await axios(config);
      return response.data;
    } catch (error) {
      console.log("error", error);
      throw error;
    }
  }

  async uploadTrainingImages(formData, onUploadProgress) {
    let config = {
      method: "post",
      url: `https://hero-gateway-24k45wua.uc.gateway.dev/image-training-image-upload-pipeline-cf`,
      headers: {
        // Let axios set Content-Type with boundary for FormData
        "Access-Control-Allow-Origin": "*",
        "X-API-Key": "AIzaSyDGP8qeLR39761Y-GTkE5DTyZ8V6duaTGU",
      },
      data: formData,
      onUploadProgress,
    };

    try {
      const response = await axios(config);
      return response.data;
    } catch (error) {
      console.log("error", error);
      throw error;
    }
  }

  // Upload video metadata (folder_path + filename) and get signed URL
  async uploadVideo(formData) {
    let config = {
      method: "post",
      url: `https://hero-gateway-24k45wua.uc.gateway.dev/hero-upload-images-videos`,
      headers: {
        // Let axios set Content-Type for FormData
        "Access-Control-Allow-Origin": "*",
        "X-API-Key": "AIzaSyDGP8qeLR39761Y-GTkE5DTyZ8V6duaTGU",
      },
      data: formData,
    };

    try {
      const response = await axios(config);
      return response.data;
    } catch (error) {
      console.log("error", error);
      throw error;
    }
  }

  async trainImages(payload) {
    let config = {
      method: "post",
      url: `https://hero-gateway-24k45wua.uc.gateway.dev/image-training-vector-index-bq-cf`,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "X-API-Key": "AIzaSyDGP8qeLR39761Y-GTkE5DTyZ8V6duaTGU",
      },
      data: payload,
    };

    try {
      const response = await axios(config);
      return response.data;
    } catch (error) {
      console.log("error", error);
      throw error;
    }
  }

  async sendMessageForimagequery(payload) {
    let config = {
      method: "post",
      url: `https://hero-gateway-24k45wua.uc.gateway.dev/image-query-test-deployment-v2`,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "X-API-Key": "AIzaSyDGP8qeLR39761Y-GTkE5DTyZ8V6duaTGU",
      },
      data: payload,
    };

    try {
      const response = await axios(config);
      return response.data;
    } catch (error) {
      console.log("error", error);
      throw error;
    }
  }

  // Process uploaded videos
  async processVideos(payload) {
    let config = {
      method: "post",
      url: `https://hero-gateway-24k45wua.uc.gateway.dev/hero-clip-videos`,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "X-API-Key": "AIzaSyDGP8qeLR39761Y-GTkE5DTyZ8V6duaTGU",
      },
      data: payload,
    };

    try {
      const response = await axios(config);
      return response.data;
    } catch (error) {
      console.log("error", error);
      throw error;
    }
  }

   async sendMessageForvideoquery(payload) {
    let config = {
      method: "post",
      url: `https://hero-gateway-24k45wua.uc.gateway.dev/hero-video-query`,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "X-API-Key": "AIzaSyDGP8qeLR39761Y-GTkE5DTyZ8V6duaTGU",
      },
      data: payload,
    };

    try {
      const response = await axios(config);
      return response.data; // Return response data
    } catch (error) {
      console.log("error", error);
      throw error;
    }
  }

  async sendMessageForImageTraining(payload) {
    let config = {
      method: "post",
      url: `https://hero-gateway-24k45wua.uc.gateway.dev/image-training-folder-creation-by-user`,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "X-API-Key": "AIzaSyDGP8qeLR39761Y-GTkE5DTyZ8V6duaTGU",
      },
      data: payload,
    };

    try {
      const response = await axios(config);
      return response.data; // Return response data
    } catch (error) {
      console.log("error", error);
      throw error;
    }
  }

  async createPayloadVersionNew(payload) {
    let config = {
      method: "post",
      url: `https://hero-gateway-24k45wua.uc.gateway.dev/create-payload-version-new`,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "X-API-Key": "AIzaSyDGP8qeLR39761Y-GTkE5DTyZ8V6duaTGU",
      },
      data: payload,
    };

    try {
      const response = await axios(config);
      return response.data;
    } catch (error) {
      console.log("error", error);
      throw error;
    }
  }

  async faceTaggingEmbeddingInsight(payload) {
    let config = {
      method: "post",
      url: `https://hero-gateway-24k45wua.uc.gateway.dev/face-tagging-embedding-insight`,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "X-API-Key": "AIzaSyDGP8qeLR39761Y-GTkE5DTyZ8V6duaTGU",
      },
      data: payload,
    };

    try {
      const response = await axios(config);
      return response.data;
    } catch (error) {
      console.log("error", error);
      throw error;
    }
  }
}

export default new ChatService();