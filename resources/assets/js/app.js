
/**
 * First we will load all of this project's JavaScript dependencies which
 * includes Vue and other libraries. It is a great starting point when
 * building robust, powerful web applications using Vue and Laravel.
 */

import { createApp } from 'vue';
import Noty from 'noty';
import Moment from 'moment';
import { store } from './store';
import './bootstrap';

window.Noty = Noty;
window.Moment = Moment;

/**
 * Next, we will create a fresh Vue application instance and attach it to
 * the page. Then, you may begin adding components to this application
 * or customize the JavaScript scaffolding to fit your unique needs.
 */

import ExampleComponent from './components/ExampleComponent.vue';
import AddProjectComponent from './components/AddProjectComponent.vue';
import EditProjectComponent from './components/EditProjectComponent.vue';
import DeleteProjectComponent from './components/DeleteProjectComponent.vue';
import AddBeneficiaryPersonalComponent from './components/AddBeneficiaryPersonalComponent.vue';
import AddBeneficiaryHouseholdComponent from './components/AddBeneficiaryHouseholdComponent.vue';
import AddBeneficiaryContactComponent from './components/AddBeneficiaryContactComponent.vue';
import BeneficiaryDependentComponent from './components/BeneficiaryDependentComponent.vue';
import BeneficiaryDependentProfileComponent from './components/BeneficiaryDependentProfileComponent.vue';
import ProjectListComponent from './components/ProjectListComponent.vue';
import ViewProject from './components/ViewProject.vue';
import ViewProjectSidebar from './components/ViewProjectSidebar.vue';
import AddStructureBeneficiary from './components/AddStructureBeneficiary.vue';

const app = createApp({});

app.component('example-component', ExampleComponent);
app.component('add-project', AddProjectComponent);
app.component('edit-project', EditProjectComponent);
app.component('delete-project', DeleteProjectComponent);
app.component('add-beneficiary-personal', AddBeneficiaryPersonalComponent);
app.component('add-beneficiary-household', AddBeneficiaryHouseholdComponent);
app.component('add-beneficiary-contact', AddBeneficiaryContactComponent);
app.component('beneficiary-dependent-component', BeneficiaryDependentComponent);
app.component('beneficiary-dependent-component-profile', BeneficiaryDependentProfileComponent);
app.component('project-list', ProjectListComponent);
app.component('view-project', ViewProject);
app.component('view-project-sidebar', ViewProjectSidebar);
app.component('add-structure-beneficiary', AddStructureBeneficiary);

app.use(store);
app.mount('#vueId');
