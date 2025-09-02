/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

export function validateRequired(value) {
  return value && value.trim() !== '';
}

export function validateCep(cep) {
  const cleanedCep = cep.replace(/\D/g, '');
  return cleanedCep.length === 8;
}

export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
