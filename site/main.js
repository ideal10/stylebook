import { createApp } from 'vue';
import { Stylebook } from '@ideal10/stylebook';
import '../dist/stylebook.css';
import './font.css';
import './site.css';
import './baselines.css';
import App from './App.vue';

createApp(App).use(Stylebook).mount('#site');
