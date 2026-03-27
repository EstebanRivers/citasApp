import { Component } from '@angular/core';
import { UsuarioResponse } from '../../models/UsuarioRequest';
import { DescripcionRoles, Roles } from '../../constants/roles';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-usuarios',
  standalone: false,
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css'
})
export class UsuariosComponent {

  usuarios: UsuarioResponse[] = [
    {username: 'cobo', roles: [Roles.ADMIN]},
    {username: 'blandon', roles: [Roles.USER]},
    {username: 'corro', roles: [Roles.USER, Roles.ADMIN]}
  ];

  transformaroRol(rol: string): string{
    return DescripcionRoles[rol as Roles] || 'Desconocido';
  }

  eliminarUsusario(username: string): void{
    Swal.fire({
      title: 'Estas seguro?',
      text: `El usuario ${username} sera eliminado permanentemente`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, eliminar',
      cancelButtonText: 'Cancelar'
    }).then(resultado =>{
      if(resultado.isConfirmed){
        this.usuarios = this.usuarios.filter(u => u.username !== username);
        Swal.fire('Eliminado', `Usuario ${username} eliminado correctamente`, 'success');
      }
    })
  }

}
