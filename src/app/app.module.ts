import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavComponent } from './components/nav/nav.component';
import { FooterComponent } from './components/footer/footer.component';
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
import { SelectVehicleComponent } from './components/select-vehicle/select-vehicle.component';
import { SelectPartsComponent } from './components/select-parts/select-parts.component';
import { PartTypeListComponent } from './components/part-type-list/part-type-list.component';
import { IndividualFormComponent } from './components/individual-form/individual-form.component';
import { CompanyFormComponent } from './components/company-form/company-form.component';
import { NewPartsFormComponent } from './components/new-parts-form/new-parts-form.component';
import { ModifyPartsFormComponent } from './components/modify-parts-form/modify-parts-form.component';
import { ModifyIndividualAccountFormComponent } from './components/modify-individual-account-form/modify-individual-account-form.component';
import { ModifyCompanyAccountFormComponent } from './components/modify-company-account-form/modify-company-account-form.component';
import { DiscountCodesComponent } from './components/discount-codes/discount-codes.component';
import { ManageShipmentComponent } from './components/manage-shipment/manage-shipment.component';

@NgModule({
  declarations: [
    AppComponent,
    NavComponent,
    FooterComponent,
    HomeComponent,
    AboutComponent,
    SignInComponent,
    SignUpComponent,
    ChooseVehicleComponent,
    ChooseEngineComponent,
    PartsComponent,
    PartDetailsComponent,
    BasketComponent,
    SettingsComponent,
    AdminPageComponent,
    SelectVehicleComponent,
    SelectPartsComponent,
    PartTypeListComponent,
    IndividualFormComponent,
    CompanyFormComponent,
    NewPartsFormComponent,
    ModifyPartsFormComponent,
    ModifyIndividualAccountFormComponent,
    ModifyCompanyAccountFormComponent,
    DiscountCodesComponent,
    ManageShipmentComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
