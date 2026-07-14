import type { NavLink, Service, Testimonial } from '@/types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#' },
  { label: 'Serviços', href: '#services' },
  { label: 'Sobre', href: '#about' },
  { label: 'Depoimentos', href: '#testimonials' },
  { label: 'Contato', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'grooming',
    icon: '✂️',
    title: 'Banho & Tosa',
    description:
      'Serviço completo de higienização com banho, tosa, corte de unhas e limpeza de ouvidos — deixando seu pet lindo e feliz.',
  },
  {
    id: 'vet',
    icon: '🩺',
    title: 'Atendimento Veterinário',
    description:
      'Nossos veterinários experientes oferecem consultas de rotina, vacinação e tratamentos para a saúde do seu animal.',
  },
  {
    id: 'hotel',
    icon: '🏡',
    title: 'Hotel para Pets',
    description:
      'Hospedagem segura e aconchegante com atenção personalizada para cães e gatos enquanto você viaja.',
  },
  {
    id: 'shop',
    icon: '🛍️',
    title: 'Pet Shop',
    description:
      'Alimentos premium, acessórios, brinquedos e produtos de cuidado cuidadosamente selecionados para seu pet.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    authorName: 'Maria S.',
    petName: 'Luna',
    petType: 'Golden Retriever',
    quote:
      'A equipe de banho e tosa da Harmonic Crescent Pet é maravilhosa. A Luna volta para casa feliz e cheirosa toda vez. Não confiaria minha pet a mais ninguém.',
    rating: 5,
  },
  {
    id: 2,
    authorName: 'Carlos M.',
    petName: 'Biscuit',
    petType: 'Gato Tabby',
    quote:
      'O atendimento veterinário é excelente. Os médicos explicaram tudo sobre a saúde do Biscuit com paciência e cuidado. Recomendo muito!',
    rating: 5,
  },
  {
    id: 3,
    authorName: 'Ana P.',
    petName: 'Pipoca',
    petType: 'Schnauzer Miniatura',
    quote:
      'Usamos o hotel pela primeira vez nas férias e fiquei aliviada. Fotos diárias, equipe atenciosa — a Pipoca mal queria ir embora!',
    rating: 5,
  },
];
