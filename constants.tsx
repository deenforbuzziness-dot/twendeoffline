
import React from 'react';
import { Destination, Stat, TestimonialAvatar } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Chepkiit Waterfalls',
    location: 'Nandi Escarpment',
    price: 'KES 900',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1657658153289-1787d79d89b3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2F0ZXJmYWxsJTIwaW4lMjBhZnJpY2F8ZW58MHx8MHx8fDA%3D',
  },
  {
    id: '2',
    name: 'Echoes of Timboroa' ,
    location: 'Highland Ridge',
    price: 'KES 0.00',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1515657834497-26509e295154?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Z3JvdXAlMjBvZiUyMGZyaWVuZHMlMjBvdXRzaWRlJTIwaW4lMjBrZW55YXxlbnwwfHwwfHx8MA%3D%3D',
  },
  {
    id: '3',
    name: 'Kerio Abyss',
    location: 'The Great Rift',
    price: 'KES 0.00',
    rating: 5.0,
    imageUrl: 'https://images.pexels.com/photos/3874511/pexels-photo-3874511.jpeg',
  }
];

export const STATS: Stat[] = [
  { value: '50+', label: 'Happy Explorers' },
  { value: '42', label: 'Hidden Gems' },
  { value: '98%', label: 'Safety Record' },
];

export const TESTIMONIALS: TestimonialAvatar[] = [
  { id: 't1', imageUrl: 'https://images.unsplash.com/photo-1712782516526-5ca388b8cf78?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGtlbnlhbiUyMGdpcmwlMjBzbWlsZXMlMjBvdXNpZGV8ZW58MHx8MHx8fDA%3D' },
  { id: 't2', imageUrl: 'https://images.unsplash.com/photo-1710115529093-1188449565f4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21pbGVzJTIwb3Vkb29ycyUyMGluJTIwYWZyaWNhfGVufDB8fDB8fHww' },
  { id: 't3', imageUrl: 'https://images.unsplash.com/photo-1739511833053-49d41628f2fa?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
];

export const WHATSAPP_NUMBER = '254716357721';

export const Icons = {
  MapPin: () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
  ),
  Calendar: () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
  ),
  Menu: () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16M4 16h16" /></svg>
  ),
  X: () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
  ),
  ArrowRight: () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
  ),
  Instagram: () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
  ),
  Facebook: () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
  ),
  XLogo: () => (
    <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.49h2.039L6.486 3.24H4.298l13.311 17.403z"/></svg>
  ),
  WhatsApp: () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.7 8.38 8.38 0 0 1 3.8.9L21 3z"></path></svg>
  )
};
