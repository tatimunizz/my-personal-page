// To add your work: put the file in public/photos/ and edit this list.
export interface Photo {
  src: string;
  name: string;
  camera: string;
  film: string;
  place?: string; // optional
}

// export const photos: Photo[] = [1, 2, 3, 4, 5, 6].map((n) => ({
//   src: `/photos/photo-${n}.jpg`,
//   name: `untitled_0${n}`,
//   camera: "Camera model and lens",
//   film: "Film roll and ISO",
//   place: n % 2 ? "City, Country" : undefined,
// }));

export const photos: Photo[] = [
  { src: "/photos/photo-1.jpg", name: "Mediterranea", camera: "Voigtlander Vitrona", film: "Kodak Gold 200", place: "Oludenis - Fetiye - Turkey" },
  { src: "/photos/photo-2.jpg", name: "Sky windows", camera: "Voigtlander Vitrona", film: "Kodak Gold 200"},
  { src: "/photos/photo-3.jpg", name: "Dead inside", camera: "Voigtlander Vitrona", film: "Kodak Gold 200", place: "Bandirma - Turkey" },
  { src: "/photos/photo-4.jpg", name: "Sunset love", camera: "Voigtlander Vitrona", film: "Kodak Gold 200", place: "Bandirma - Turkey" },
  { src: "/photos/photo-5.jpg", name: "Dur", camera: "Voigtlander Vitrona", film: "Kodak Gold 200", place: "Bandirma - Turkey" },
  { src: "/photos/photo-6.jpg", name: "Novo Mundo", camera: "Voigtlander Vitrona", film: "Kodak Gold 200", place: "Madrid - Spain" },
  { src: "/photos/photo-7.jpg", name: "Quadrilha 1", camera: "Voigtlander Vitrona", film: "Vision3 500T/5219", place: "São Cristovão Fair - Rio de Jandeiro - Brasil" },
  { src: "/photos/photo-8.jpg", name: "Quadrilha 2", camera: "Voigtlander Vitrona", film: "Vision3 500T/5219", place: "São Cristovão Fair - Rio de Jandeiro - Brasil" },
  { src: "/photos/photo-9.jpg", name: "Quadrilha 3", camera: "Voigtlander Vitrona", film: "Vision3 500T/5219", place: "São Cristovão Fair - Rio de Jandeiro - Brasil" },
  { src: "/photos/photo-10.jpg", name: "Jun Party", camera: "Voigtlander Vitrona", film: "Vision3 500T/5219", place: "São José - Santa Catarina - Brasil" },
  { src: "/photos/photo-11.jpg", name: "Paradise road", camera: "Voigtlander Vitrona", film: "Kodak Gold 200", place: "Chile" },
  { src: "/photos/photo-12.jpg", name: "Tuba", camera: "Voigtlander Vitrona", film: "Kodak Gold 200", place: "Chile" },
  { src: "/photos/photo-13.jpg", name: "Life elixir", camera: "Olympus OM-10", film: "placeholder", place: "Florianópolis - Brasil" },
  { src: "/photos/photo-14.jpg", name: "Stack", camera: "Canonet QL17", film: "placeholder", place: "Florianópolis - Brasil" },
  { src: "/photos/photo-15.jpg", name: "Planted", camera: "Canonet QL17", film: "placeholder", place: "Florianópolis - Brasil" },
  { src: "/photos/photo-16.jpg", name: "Dancing Breeze", camera: "Olympus PEN", film: "placeholder", place: "Florianópolis - Brasil" },
  { src: "/photos/photo-17.jpg", name: "Horror story", camera: "Voigtlander Vitrona", film: "Petra 200", place: "Zurich - Switzerland" },
  { src: "/photos/photo-18.jpg", name: "Magnific", camera: "Voigtlander Vitrona", film: "Petra 200", place: "Zurich - Switzerland" },
];