import { Component, inject } from '@angular/core';
import { Table } from '../../../components/table/table';
import { IClient } from '../../../interfaces/iclient';
import { IMetadataColumn } from '../../../interfaces/imetadata-column';
import { Container } from '../../../components/container/container';
import { Paginator } from '../../../components/paginator/paginator';
import { environment } from '../../../../environments/environment.development';
import { KeypadButton } from '../../../components/keypad-button/keypad-button';
import { IKeypadButton } from '../../../interfaces/ikeypad-button';
import { MatTooltip, MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';
import { MatColumnDef, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { FormClient } from '../form-client/form-client';

@Component({
  selector: 'app-list-clients',
  imports: [Container,
    Table, Paginator, KeypadButton,
    MatColumnDef, MatTableModule, MatButtonModule,
    MatTooltipModule,
    MatIconModule],
  templateUrl: './list-clients.html',
  styleUrl: './list-clients.css'
})
export class ListClients {
  dataClient: IClient[] = [
    { id: '1', dni: '123', firstname: 'Juan', lastname: 'Fokin', email: 'jfokin@gma.com' },
    { id: '2', dni: '234', firstname: 'Enner', lastname: 'Valencia', email: 'Evaleokin@hot.com' },
    { id: '3', dni: '567', firstname: 'Fierro', lastname: 'Hincapie', email: 'fierropie@hot.com' },
    { id: '4', dni: '890', firstname: 'Alex', lastname: 'Papasito', email: 'apapasito@hotmail.com' },
    { id: '5', dni: '135', firstname: 'Fernanda', lastname: 'Barrio', email: 'fnanda@hot.com' },
    { id: '6', dni: '123', firstname: 'Juan', lastname: 'Fokin', email: 'jfokin@gma.com' },
    { id: '7', dni: '234', firstname: 'Enner', lastname: 'Valencia', email: 'Evaleokin@hot.com' },
    { id: '8', dni: '567', firstname: 'Fierro', lastname: 'Hincapie', email: 'fierropie@hot.com' },
    { id: '9', dni: '890', firstname: 'Alex', lastname: 'Papasito', email: 'apapasito@hotmail.com' },
    { id: '10', dni: '135', firstname: 'Fernanda', lastname: 'Barrio', email: 'fnanda@hot.com' },
    { id: '11', dni: '123', firstname: 'Juan', lastname: 'Fokin', email: 'jfokin@gma.com' },
    { id: '12', dni: '234', firstname: 'Enner', lastname: 'Valencia', email: 'Evaleokin@hot.com' },
    { id: '13', dni: '567', firstname: 'Fierro', lastname: 'Hincapie', email: 'fierropie@hot.com' },
    { id: '14', dni: '890', firstname: 'Alex', lastname: 'Papasito', email: 'apapasito@hotmail.com' },
    { id: '15', dni: '135', firstname: 'Fernanda', lastname: 'Barrio', email: 'fnanda@hot.com' },
  ]
  metaDataColumsClient: IMetadataColumn[] = [
    { field: 'id', title: 'ID' },
    { field: 'dni', title: 'CEDULA' },
    { field: 'firstname', title: 'NOMBRE' },
    { field: 'lastname', title: 'APELLIDO' },
    { field: 'email', title: 'CORREO ELECTRÓNICO' },
  ]
  records: IClient[] = []
  totalRecords: number
  keypadButtons: IKeypadButton[] = [
    { icon: 'cloud_dowload', tooltip: 'DESCARGAR', color: 'accent', action: 'DOWLOAD' },
    { icon: 'add', tooltip: 'AGREGAR', color: 'primary', action: 'NEW' },

  ]
  dialog = inject(MatDialog)
  constructor() {
    this.totalRecords = this.dataClient.length
    this.changePage(0)
  }
  changePage(page: number) {
    const pageSize = environment.PAGE_SIZE
    const skip = pageSize * page
    this.records = this.dataClient.slice(skip, skip + pageSize)
  }
  openForm(row: any | null = null) {
    const options = {
      panelClass: 'panel-container',
      disableClose: true,
      data: row
    }
    const reference: MatDialogRef<FormClient> = this.dialog.open(FormClient, options)
  }
  delete(id: string) { }
}
