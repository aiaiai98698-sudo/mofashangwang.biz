import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import MagicLayout from './MagicLayout.vue';
import HomeLayout from './components/HomeLayout.vue';
import BrandDirectory from './components/BrandDirectory.vue';
import BrandObservatoryCard from './components/BrandObservatoryCard.vue';
import ClientDirectory from './components/ClientDirectory.vue';
import DecisionToolsSuite from './components/DecisionToolsSuite.vue';
import PricingLeaderboardTriple from './components/PricingLeaderboardTriple.vue';
import GuangsuyunSpotlight from './components/GuangsuyunSpotlight.vue';
import ObservatoryPreview from './components/ObservatoryPreview.vue';
import LearningRoadmapSection from './components/LearningRoadmapSection.vue';
import './styles/magicnet.css';

export default {
  extends: DefaultTheme,
  Layout: MagicLayout,
  enhanceApp({ app }) {
    app.component('HomeLayout', HomeLayout);
    app.component('BrandDirectory', BrandDirectory);
    app.component('BrandObservatoryCard', BrandObservatoryCard);
    app.component('ClientDirectory', ClientDirectory);
    app.component('DecisionToolsSuite', DecisionToolsSuite);
    app.component('PricingLeaderboardTriple', PricingLeaderboardTriple);
    app.component('GuangsuyunSpotlight', GuangsuyunSpotlight);
    app.component('ObservatoryPreview', ObservatoryPreview);
    app.component('LearningRoadmapSection', LearningRoadmapSection);
  }
} satisfies Theme;
