/* ============================================================
   Central de imagens — ÚNICO lugar para trocar pelas fotos reais.
   Enquanto as fotos não chegam, cada chave guarda a DESCRIÇÃO
   do que deve ocupar aquele espaço (exibida pelo <Placeholder />).
   Quando a Lash Beauty Studio enviar os registros reais, basta
   substituir cada descrição pela URL (ou apontar para
   /images/foto.jpg em public/).
   ============================================================ */

export const images = {
  hero: 'Imagem de destaque da página inicial — close de olhos com extensão de cílios aplicada, em iluminação quente de estúdio',
  profissional: 'Imagem de perfil da profissional — Lash Beauty Studio segurando pinças de lash designer',
  servicoFioAFio: 'Foto de extensão de cílios — técnica fio a fio (clássica), efeito natural',
  servicoVolumeBrasileiro: 'Foto de extensão de cílios — volume brasileiro em leques leves',
  servicoVolumeRusso: 'Foto de extensão de cílios — volume russo em efeito dramático',
  servicoManutencao: 'Foto de procedimento de manutenção — escovinha penteando a extensão de cílios',
  galeriaPerfil: 'Imagem da galeria — perfil de cliente com curvatura dos cílios em evidência',
  galeriaDetalhe: 'Imagem da galeria — detalhe da raiz dos cílios com isolamento fio a fio',
  galeriaGlamour: 'Imagem da galeria — olhar para cima destacando cílios volumosos',
  galeriaRetrato: 'Imagem da galeria — retrato de cliente com olhar realçado pelas extensões',
}
