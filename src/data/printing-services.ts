export interface PrintingService {
	id: string;
	name: string;
	label: string;
	summary: string;
	process: string;
	advantages: string[];
	limitations: string[];
	suitableFor: string;
	relatedProducts: { slug: string; label: string }[];
}

export const printingServices: PrintingService[] = [
	{
		id: "sablon-manual",
		name: "Sablon manual",
		label: "Teknik tekstil",
		summary:
			"Metode cetak yang mendorong tinta melewati screen atau kain kasa berpola ke permukaan bahan.",
		process:
			"Artwork disiapkan untuk kebutuhan screen, kemudian tinta diaplikasikan melalui area terbuka pada screen ke media. Pemisahan warna, jenis tinta, dan bahan menentukan persiapan produksinya.",
		advantages: [
			"Pilihan tinta dan efek dapat disesuaikan dengan bahan serta tujuan desain.",
			"Dapat dipertimbangkan untuk desain yang konsisten dan bidang cetak berulang.",
		],
		limitations: [
			"Setiap warna dapat memerlukan persiapan screen tersendiri.",
			"Detail sangat kecil, gradasi, dan tekstur perlu dievaluasi berdasarkan screen, tinta, serta bahan.",
		],
		suitableFor:
			"Desain kaos atau tekstil dengan ukuran, jumlah warna, dan material yang sesuai dengan proses screen printing.",
		relatedProducts: [{ slug: "kaos-sablon", label: "Kaos sablon" }],
	},
	{
		id: "digital-printing",
		name: "Digital printing",
		label: "Cetak berbasis file",
		summary:
			"Proses yang mengirimkan data digital ke perangkat cetak tanpa membuat pelat seperti pada offset konvensional.",
		process:
			"File diproses sesuai perangkat, tinta, dan media yang digunakan. Istilah ini mencakup beragam mesin, dari cetak lembaran hingga format lebar, dengan batas bahan dan ukuran yang berbeda.",
		advantages: [
			"Perubahan artwork dapat dikelola dari file tanpa mengganti pelat cetak.",
		"Dapat mendukung kebutuhan dengan variasi desain atau jumlah terbatas, bergantung pada perangkat dan spesifikasi.",
		],
		limitations: [
			"Pilihan media, ukuran, warna, dan finishing bergantung pada kemampuan mesin.",
			"Hasil warna di layar tidak selalu sama dengan hasil cetak; proof dan profil warna perlu dibahas.",
		],
		suitableFor:
			"Poster, banner, stiker, materi promosi, dan kebutuhan lain yang cocok dengan ukuran serta media perangkat cetak.",
		relatedProducts: [
			{ slug: "banner-spanduk", label: "Banner dan spanduk" },
			{ slug: "stiker-label", label: "Stiker dan label" },
			{ slug: "media-promosi", label: "Media promosi" },
		],
	},
	{
		id: "offset-printing",
		name: "Offset printing",
		label: "Cetak berbasis pelat",
		summary:
			"Proses cetak yang memindahkan tinta dari pelat ke blanket, lalu ke media cetak.",
		process:
			"File dipisahkan dan dipersiapkan untuk pelat. Pada mesin offset, tinta dipindahkan secara bertahap ke media; persiapan awal, jenis kertas, dan pengendalian warna menjadi bagian dari alur produksi.",
		advantages: [
			"Dapat dipertimbangkan untuk pekerjaan berulang dengan spesifikasi yang konsisten.",
		"Memiliki pilihan kontrol warna dan material yang bergantung pada mesin serta pengaturan produksi.",
		],
		limitations: [
			"Persiapan pelat dan penyetelan awal perlu diperhitungkan sebelum proses cetak.",
			"Perubahan desain antarlembar tidak sesederhana mengganti file pada proses digital.",
		],
		suitableFor:
			"Brosur, kartu, undangan, dan materi lembaran lain ketika spesifikasi, jumlah, serta kebutuhan warna sesuai dengan proses offset.",
		relatedProducts: [
			{ slug: "undangan-cetak", label: "Undangan cetak" },
			{ slug: "kartu-nama-brosur", label: "Kartu nama dan brosur" },
		],
	},
	{
		id: "dtf",
		name: "DTF (Direct to Film)",
		label: "Transfer tekstil",
		summary:
			"Desain dicetak pada film transfer, diberi lapisan perekat sesuai proses, lalu dipindahkan ke tekstil dengan panas.",
		process:
			"Artwork diproses pada film, lapisan perekat diaplikasikan, lalu transfer ditekan ke bahan dengan parameter mesin yang sesuai.",
		advantages: [
			"Desain dapat dipindahkan dari transfer ke berbagai tekstil yang kompatibel dengan prosesnya.",
			"Dapat menangani ilustrasi berwarna tanpa membuat screen terpisah untuk tiap warna.",
		],
		limitations: [
			"Kecocokan dan daya tahan transfer dipengaruhi material, tinta, film, parameter press, dan perawatan.",
			"Lapisan transfer dapat terasa berbeda dari tinta yang dicetak langsung ke kain.",
		],
		suitableFor:
			"Desain tekstil yang sesuai dengan ukuran transfer dan kain yang telah dikonfirmasi untuk proses DTF.",
		relatedProducts: [{ slug: "kaos-sablon", label: "Kaos sablon" }],
	},
	{
		id: "dtg",
		name: "DTG (Direct to Garment)",
		label: "Cetak langsung ke kain",
		summary:
			"Printer tekstil menyemprotkan tinta langsung ke pakaian yang ditempatkan pada platen mesin.",
		process:
			"File disesuaikan dengan area cetak, pakaian dipersiapkan menurut kebutuhan tinta, kemudian desain dicetak dan diproses sesuai instruksi mesin.",
		advantages: [
			"Desain dicetak langsung ke pakaian tanpa film transfer sebagai perantara.",
		"Dapat digunakan untuk artwork berwarna pada pakaian yang kompatibel dengan tinta dan pengaturan perangkat.",
		],
		limitations: [
			"Jenis kain, warna pakaian, pretreatment, dan kebutuhan tinta putih memengaruhi hasil.",
			"Ukuran serta posisi cetak dibatasi area kerja mesin dan bentuk pakaian.",
		],
		suitableFor:
			"Desain pakaian yang cocok dengan komposisi kain, warna, ukuran bidang, dan karakter perangkat DTG yang digunakan.",
		relatedProducts: [{ slug: "kaos-sablon", label: "Kaos sablon" }],
	},
	{
		id: "cetak-merchandise",
		name: "Cetak merchandise",
		label: "Personalisasi produk",
		summary:
			"Rangkaian teknik untuk menerapkan identitas atau artwork pada barang dengan bentuk dan material yang beragam.",
		process:
			"Metode dipilih per jenis barang: misalnya transfer atau sablon untuk tekstil, sublimasi pada permukaan berlapis yang sesuai, atau cetak UV untuk material tertentu.",
		advantages: [
			"Desain dapat diterapkan pada berbagai jenis barang sesuai material dan area cetaknya.",
		"Bentuk produk memberi pilihan format selain media kertas atau pakaian.",
		],
		limitations: [
			"Tidak ada satu teknik yang cocok untuk semua bentuk, material, atau permukaan.",
		"Posisi cetak, toleransi, dan tampilan warna dapat berubah mengikuti bentuk barang.",
		],
		suitableFor:
			"Barang komunitas, cendera mata, atau perlengkapan acara ketika produk dan metode cetaknya sudah dipastikan kompatibel.",
		relatedProducts: [{ slug: "merchandise-cetak", label: "Merchandise cetak" }],
	},
];
