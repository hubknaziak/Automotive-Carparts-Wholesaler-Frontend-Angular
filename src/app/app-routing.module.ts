import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { SignInComponent } from './pages/sign-in/sign-in.component';
import { SignUpComponent } from './pages/sign-up/sign-up.component';
import { ChooseVehicleComponent } from './pages/choose-vehicle/choose-vehicle.component';
import { ChooseEngineComponent } from './pages/choose-engine/choose-engine.component';
import { PartsComponent } from './pages/parts/parts.component';
import { PartDetailsComponent } from './pages/part-details/part-details.component';
import { BasketComponent } from './pages/basket/basket.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { AdminPageComponent } from './pages/admin-page/admin-page.component';
import { NewPartsFormComponent } from './components/new-parts-form/new-parts-form.component';
import { ModifyPartsFormComponent } from './components/modify-parts-form/modify-parts-form.component';
import { ModifyIndividualAccountFormComponent } from './components/modify-individual-account-form/modify-individual-account-form.component';
import { ModifyCompanyAccountFormComponent } from './components/modify-company-account-form/modify-company-account-form.component';
import { DiscountCodesComponent } from './components/discount-codes/discount-codes.component';
import { ManageShipmentComponent } from './components/manage-shipment/manage-shipment.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'signIn', component: SignInComponent },
  { path: 'signUp', component: SignUpComponent },
  { path: 'chooseVehicle', component: ChooseVehicleComponent },
  { path: 'chooseEngine/:modelId/:generationId', component: ChooseEngineComponent },
  { path: 'parts/:modelId/:idEngine', component: PartsComponent },
  { path: 'partDetails', component: PartDetailsComponent },
  { path: 'basket', component: BasketComponent },
  { path: 'settings', component: SettingsComponent },
  { path: 'adminPage', component: AdminPageComponent },
  { path: 'newPartForm', component: NewPartsFormComponent },
  { path: 'modifyPartForm', component: ModifyPartsFormComponent },
  { path: 'modifyIndividualAccountForm', component: ModifyIndividualAccountFormComponent },
  { path: 'modifyCompanyAccountForm', component: ModifyCompanyAccountFormComponent },
  { path: 'manageDiscountCodes', component: DiscountCodesComponent },
  { path: 'manageShipment', component: ManageShipmentComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
