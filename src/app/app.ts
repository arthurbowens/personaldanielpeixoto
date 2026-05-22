import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  readonly currentYear = new Date().getFullYear();

  readonly whatsappUrl =
    'https://wa.me/5588996906301?text=Ol%C3%A1%20Daniel%2C%20vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20treinos.';

  readonly credentials = [
    { icon: 'fitness', label: 'Personal Trainer' },
    { icon: 'target', label: 'Especialista em Hipertrofia Feminina' },
    { icon: 'education', label: 'Profissional de Educação Física' },
    { icon: 'science', label: 'Pós-graduado em Fisiologia do Exercício' },
  ] as const;

  readonly differentials = [
    {
      title: 'Hipertrofia feminina com método',
      description:
        'Treinos planejados para desenvolver massa muscular com segurança, eficiência e progressão real.',
    },
    {
      title: 'Base científica',
      description:
        'Cada treino possui objetivo, estratégia e estrutura fundamentados em fisiologia do exercício.',
    },
    {
      title: 'Acompanhamento de verdade',
      description:
        'Correção de execução, progressão de cargas e suporte próximo para você evoluir com confiança.',
    },
    {
      title: 'Resultados sustentáveis',
      description:
        'Sem atalhos e sem promessas irreais. O foco é construir resultados duradouros e transformar sua rotina.',
    },
  ];
}
