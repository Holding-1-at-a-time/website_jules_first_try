/* eslint-disable */
import * as clusterPages from "../clusterPages.ts";
import * as pillarPages from "../pillarPages.ts";
import * as reviews from "../reviews.ts";

export const api = {
  clusterPages: {
    createClusterPage: clusterPages.createClusterPage,
    getByPillarAndSlug: clusterPages.getByPillarAndSlug,
    updateClusterRelationships: clusterPages.updateClusterRelationships,
  },
  pillarPages: {
    createPillarPage: pillarPages.createPillarPage,
    getBySlug: pillarPages.getBySlug,
    getWithClusters: pillarPages.getWithClusters,
  },
  reviews: {
    createReview: reviews.createReview,
  },
};
