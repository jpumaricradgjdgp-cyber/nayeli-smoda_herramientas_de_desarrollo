import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { asset } from '../../core/utils/assets';
@Component({standalone:true,imports:[CommonModule],templateUrl:'./about.html'})
export class AboutPage{
  banner=asset('Nosotros_img/portada_nosotros.png');
  model=asset('Nosotros_img/modelo.png');
  mission=asset('mision.jpg');
  vision=asset('vision.jpg');
  teamImage=asset('Nosotros_img/Juntos.jpg');
  team: { name: string; role: string; branch: string; image?: string; initials: string }[] = [
    { name: 'Luz Daniela Grandez Cayo', role: 'Interfaz de usuario y estilos', branch: 'feature/ui', image: asset('Nosotros_img/Luz.png'), initials: 'LG' },
    { name: 'Josue Daniel Gonzales Pumaricra', role: 'Lógica de negocio en el backend y coordinación', branch: 'feature/backend', image: asset('Nosotros_img/josue.jpeg'), initials: 'JG' },
    { name: 'Ian Arturo Callirgos Huamán', role: 'Conexión y modelo de la base de datos', branch: 'feature/database', initials: 'IC' },
    { name: 'Diego Alexander Chavez Villegas', role: 'Pruebas automatizadas y validación', branch: 'feature/testing', initials: 'DC' },
    { name: 'Jordy Jacobo Espinoza Molina', role: 'Documentación y revisión de código', branch: 'docs', initials: 'JE' }
  ];
  values=['Centrado en las personas','Orientación al cliente','Desarrollo sostenible','Innovación','Integridad'];
}
