import test from "node:test";


class AlertDefinitions {

constructor (page){
    this.page = page;
    this.Alertbutton = page.locator("mat-content ng-tns-c1676997785-8")
    this.alertdropdown = page.locator("//span[@class='mat-expansion-indicator ng-tns-c1676997785-8 ng-trigger ng-trigger-indicatorRotate ng-star-inserted']")
    this.alertDefinitions = page.locator({hastext : "Alert Definitions"})
    this.facilitydropdown = page.locator("#mat-select-0")
    this.facilitydropdownselect = page.locator("#mat-select-value-1")
    this.filterbyAll = page.locator ("#mat-select-value-3")
    this.filterbyallselectparameter = page.locator ("mat-select-2")
    this.filterbyparameterselect = page.locator("mat-select-value-25") // for selecting the parameter
    this.filterbyAllDevice = page.locator("mat-select-value-23")
    this.filterbutton = page.locator("//button[@class='btn btn-success add_Button']")
    this.exceldownloadbutton = page.locator(".mat-icon.notranslate.mat-mdc-tooltip-trigger.material-icons.mat-ligature-font.mat-icon-no-color")
    this.NewBUtton = page.locator("a[class='btn btn-success add_Button']")
    this.ManageButton = page.locator ("(//a[@type='submit'][normalize-space()='Manage'])[1]")
    this.AlertName = page.locator("#mat-input-10")
    this.NormalCondiditionBUtton = page.locator ("#mat-radio-19-input")
    this.complexConditionBUtton = page.locator ("#mat-radio-20-input")
    this.specialconditionbutton = page.locator("#mat-radio-21-input")
    this.parameterselctedropdown = page.locator ("#mat-select-value-13") 
    this.parameterselected = page.locator("#mdc-list-item__primary-text")
    this.operatordropdown = page.locator("#mat-select-value-15")
    this.operatorselected = page.locator("//span[normalize-space()='Less than (<)']")
    this.Valuedropdown = page.locator("#mat-input-3")
    this.extraparameterdropdown = page.locator ("#mat-select-value-17")
    this.extraparameterselected = page.locator("#mat-option-107")
    this.fordurationimmediately = page.locator("//input[@id='mat-radio-7-input']")
    this.repeatevery = page.locator("#mat-radio-12-input")
    this.Selectdevicecheckbox = page.locator("#mat-mdc-checkbox-1-input") 
    this.Emailsendemailalertscheckbox = page.locator("#mat-mdc-checkbox-2-input")
    this.Emailalertsfacilitycheckbox = page.locator("#mat-mdc-checkbox-3-input")
    this.EmailAdditionalEmailcontacts = page.locator("//input[@id='mat-input-3']") /// to write for this write like this   await this.textBox.fill(text);
    this.Emailgroupchecbox = page.locator("#mat-select-value-7")
    this.Emailgroupselected = page.locator("#mat-option-201")
    this.SMSsendalertcheckbox = page.locator("#mat-mdc-checkbox-4-input")
    this.SMSalertsfacilitycheckbox = page.locator("#mat-mdc-checkbox-5")
    this.SMSAdditionalSMScontacts = page.locator("#mat-input-4")
    this.SMSgroupchecbox = page.locator("#mat-select-value-9")
    this.SMSgroupselected = page.locator("#mat-select-8")
    this.Sendpushnotificationcheckbox = page.locator("#mat-mdc-checkbox-6")
    this.Sendpushnotificationgroupcheckbox = page.locator("#mat-select-value-11") 
    this.Sendpushnotificationgroupselected = page.locator("#mat-option-226")
    this.Submitbutton = page.locator(".btn.btn-primary")
    this.updatebutton = page.locator("(//button[normalize-space()='Update'])[1]")
    this.deletebutton = page.locator(".btn.btn-secondary")

    

    
    async NormalAlertcreated(this.NewBUtton,this.AlertName,this.NormalCondiditionBUtton,this.parameterselctedropdown,this.parameterselected,this.operatordropdown,this.operatorselected,this.Valuedropdown,)

    

}

}