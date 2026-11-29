export const productCategories = [
	{ slug: "sablon-kaos", name: "Sablon kaos" },
	{ slug: "banner-spanduk", name: "Banner dan spanduk" },
	{ slug: "stiker-label", name: "Stiker dan label" },
	{ slug: "undangan", name: "Undangan" },
	{ slug: "kartu-nama-brosur", name: "Kartu nama dan brosur" },
	{ slug: "merchandise", name: "Merchandise" },
	{ slug: "produk-promosi", name: "Produk promosi" },
] as const;

export type ProductCategorySlug = (typeof productCategories)[number]["slug"];

export interface CatalogProduct {
	name: string;
	slug: string;
	category: ProductCategorySlug;
	description: string;
	uses: string;
	materials: string[];
	techniques: string[];
	filePreparation: string[];
	consultations: string[];
	relatedArticleIds: string[];
}

export const products: CatalogProduct[] = [
	{
		name: "Kaos sablon",
		slug: "kaos-sablon",
		category: "sablon-kaos",
		description:
			"Kaos dengan desain cetak untuk identitas usaha, komunitas, acara, atau koleksi kreatif.",
		uses:
			"Digunakan sebagai pakaian kerja, seragam kegiatan, media kampanye, merchandise, atau produk yang menampilkan ilustrasi dan identitas visual.",
		materials: [
			"Katun dengan berbagai konstruksi dan ketebalan",
			"Campuran katun dan polyester",
			"Polyester untuk aplikasi tertentu seperti sublimasi",
		],
		techniques: [
			"Sablon manual untuk desain dengan pemisahan warna yang sesuai",
			"DTF untuk desain yang dicetak pada film lalu ditransfer dengan panas",
			"DTG untuk mencetak langsung ke permukaan tekstil yang kompatibel",
			"Sublimasi pada bahan polyester yang sesuai",
		],
		filePreparation: [
			"Tentukan ukuran dan posisi desain berdasarkan ukuran pakaian.",
			"Gunakan file vektor untuk artwork yang perlu dipisah warna; siapkan raster transparan pada ukuran dan resolusi akhir untuk proses transfer tertentu.",
			"Periksa warna, detail kecil, dan latar transparan pada mockup dengan warna kaos yang direncanakan.",
		],
		consultations: [
			"Komposisi kain, warna pakaian, ukuran area cetak, dan teknik yang cocok.",
			"Jumlah warna serta kebutuhan underbase atau lapisan putih untuk desain tertentu.",
			"Ketahanan hasil dan petunjuk perawatan yang dapat diberikan penyedia jasa.",
		],
		relatedArticleIds: [
			"mengenal-jenis-jenis-sablon-kaos",
			"perbedaan-dtf-dan-dtg",
		],
	},
	{
		name: "Banner dan spanduk",
		slug: "banner-spanduk",
		category: "banner-spanduk",
		description:
			"Media visual format lebar untuk menyampaikan informasi acara, penunjuk arah, atau materi promosi.",
		uses:
			"Dapat dipasang pada kegiatan, ruang usaha, area pameran, atau lokasi lain yang membutuhkan pesan terlihat dari jarak tertentu.",
		materials: [
			"Media berbahan flexi untuk penggunaan dan kondisi pemasangan yang berbeda",
			"Mesh untuk kebutuhan tertentu yang mempertimbangkan aliran udara",
			"Kain atau bahan khusus sesuai aplikasi dan perangkat cetak",
		],
		techniques: [
			"Cetak digital format lebar dengan jenis tinta dan mesin yang menyesuaikan media",
			"Finishing seperti potong, kelim, atau lubang pemasangan jika diperlukan",
		],
		filePreparation: [
			"Atur ukuran dokumen sesuai ukuran jadi dan orientasi pemasangan.",
			"Gunakan gambar dengan resolusi memadai pada ukuran penempatan; kebutuhan resolusi bergantung pada ukuran akhir dan jarak pandang.",
			"Jauhkan teks penting dari tepi dan sediakan bleed sesuai instruksi penyedia jasa.",
		],
		consultations: [
			"Lokasi dan durasi pemasangan, paparan cuaca, arah pandang, serta metode pemasangan.",
			"Jenis media, tinta, finishing tepi, dan posisi lubang atau rangka.",
			"Ukuran jadi, jarak baca, dan persyaratan file dari mesin yang digunakan.",
		],
		relatedArticleIds: ["mengenal-digital-printing"],
	},
	{
		name: "Stiker dan label",
		slug: "stiker-label",
		category: "stiker-label",
		description:
			"Cetakan berperekat untuk identitas kemasan, penanda produk, dekorasi, atau informasi singkat.",
		uses:
			"Stiker dan label membantu membedakan produk, menyampaikan informasi, atau menambahkan elemen visual pada kemasan dan permukaan yang sesuai.",
		materials: [
			"Kertas stiker untuk penggunaan yang sesuai dengan lingkungan kering",
			"Vinyl untuk aplikasi yang memerlukan karakter bahan berbeda dari kertas",
			"BOPP dan bahan sintetis lain sesuai kebutuhan label",
		],
		techniques: [
			"Cetak digital atau offset sesuai jumlah, ukuran, dan spesifikasi",
			"Potong bentuk mengikuti garis desain atau bentuk lembar",
			"Laminasi sebagai opsi finishing yang perlu dicocokkan dengan bahan dan penggunaan",
		],
		filePreparation: [
			"Pisahkan garis potong dari artwork dan ikuti format garis potong yang diminta.",
			"Sediakan bleed di luar garis potong dan area aman untuk teks atau logo.",
			"Pastikan ukuran akhir, jarak antarlabel, dan orientasi gulungan atau lembar telah ditentukan.",
		],
		consultations: [
			"Jenis permukaan, kondisi penggunaan, paparan air atau panas, dan kebutuhan daya rekat.",
			"Bahan, jenis perekat, bentuk potong, laminasi, serta format lembar atau gulungan.",
			"Apakah label memerlukan informasi wajib atau kode yang harus tetap terbaca.",
		],
		relatedArticleIds: ["mengenal-digital-printing"],
	},
	{
		name: "Undangan cetak",
		slug: "undangan-cetak",
		category: "undangan",
		description:
			"Materi cetak untuk menyampaikan detail acara dengan susunan informasi dan tampilan yang dirancang khusus.",
		uses:
			"Undangan digunakan untuk acara pribadi, komunitas, maupun kegiatan organisasi, dalam format satu lembar atau beberapa panel lipat.",
		materials: [
			"Kertas coated seperti art paper atau art carton",
			"Kertas tanpa lapisan dengan tekstur atau karakter tertentu",
			"Kertas khusus yang kompatibel dengan teknik cetak dan finishing pilihan",
		],
		techniques: [
			"Cetak digital untuk alur produksi berbasis file langsung",
			"Offset untuk kebutuhan cetak yang sesuai dengan persiapan pelat",
			"Finishing opsional seperti foil, emboss, atau lipat sesuai kemampuan produksi",
		],
		filePreparation: [
			"Periksa ejaan nama, tanggal, waktu, lokasi, dan informasi penting.",
			"Siapkan panel, urutan halaman, garis lipat, bleed, dan area aman pada ukuran jadi.",
			"Pastikan font disematkan atau diubah menjadi outline sesuai kesepakatan produksi.",
		],
		consultations: [
			"Ukuran, bentuk lipat, pilihan kertas, amplop, dan finishing.",
			"Proof warna dan proof konten sebelum seluruh materi diproduksi.",
			"Apakah ada data personalisasi yang perlu disiapkan terpisah.",
		],
		relatedArticleIds: ["mengenal-digital-printing"],
	},
	{
		name: "Kartu nama dan brosur",
		slug: "kartu-nama-brosur",
		category: "kartu-nama-brosur",
		description:
			"Materi cetak informasi untuk memperkenalkan usaha, layanan, program, atau kontak dalam format ringkas.",
		uses:
			"Kartu nama mendukung pertukaran informasi kontak, sedangkan brosur membantu menyusun penjelasan dan gambar dalam satu atau beberapa panel.",
		materials: [
			"Art paper atau art carton dengan pilihan lapisan permukaan",
			"Kertas tanpa lapisan untuk karakter permukaan yang berbeda",
			"Kertas lain sesuai kebutuhan lipat, tulis, dan finishing",
		],
		techniques: [
			"Cetak digital atau offset sesuai spesifikasi dan jumlah",
			"Potong ukuran jadi, lipat brosur, atau finishing permukaan bila diperlukan",
		],
		filePreparation: [
			"Gunakan ukuran jadi, jumlah panel, dan urutan baca yang benar.",
			"Periksa teks kontak, tautan, nomor, serta konsistensi identitas visual.",
			"Tambahkan bleed dan area aman; siapkan file multi-halaman atau spread sesuai arahan produksi.",
		],
		consultations: [
			"Jenis kertas, ketebalan, arah serat bila relevan, dan bentuk lipatan.",
			"Ukuran jadi, jumlah panel atau halaman, dan area potong.",
			"Kesesuaian finishing dengan penggunaan, keterbacaan, dan anggaran produksi.",
		],
		relatedArticleIds: ["mengenal-digital-printing"],
	},
	{
		name: "Merchandise cetak",
		slug: "merchandise-cetak",
		category: "merchandise",
		description:
			"Barang yang diberi identitas visual atau desain untuk komunitas, acara, hadiah, maupun kebutuhan usaha.",
		uses:
			"Merchandise dapat menjadi benda kenangan, perlengkapan kegiatan, atau media yang membawa identitas organisasi dan merek.",
		materials: [
			"Kain seperti katun atau polyester untuk barang tekstil",
			"Keramik berlapis untuk produk tertentu seperti mug",
			"Akrilik, logam, atau bahan lain bergantung pada bentuk produk",
		],
		techniques: [
			"Sablon atau transfer tekstil pada barang kain yang kompatibel",
			"Sublimasi untuk bahan dan lapisan yang dirancang menerima proses tersebut",
			"Cetak UV atau metode lain sesuai material dan bentuk objek",
		],
		filePreparation: [
			"Pastikan dimensi desain mengikuti bidang cetak pada produk, bukan hanya ukuran bidang datar.",
			"Siapkan versi vektor untuk logo dan file raster transparan pada ukuran akhir bila dibutuhkan.",
			"Periksa posisi, orientasi, dan keterbacaan desain pada bentuk barang.",
		],
		consultations: [
			"Jenis produk, material, bentuk bidang cetak, dan kompatibilitas teknik.",
			"Posisi cetak, toleransi area, serta perubahan tampilan warna pada bahan.",
			"Contoh atau proof pada produk sebelum menyetujui produksi keseluruhan.",
		],
		relatedArticleIds: [
			"mengenal-jenis-jenis-sablon-kaos",
			"perbedaan-dtf-dan-dtg",
		],
	},
	{
		name: "Media promosi cetak",
		slug: "media-promosi",
		category: "produk-promosi",
		description:
			"Materi cetak untuk menyampaikan pesan kampanye, program, acara, atau informasi produk kepada audiens.",
		uses:
			"Contohnya mencakup flyer, poster, materi meja, panel display, dan media informasi lain yang dipilih sesuai ruang serta cara penyampaian.",
		materials: [
			"Kertas coated atau tanpa lapisan untuk flyer dan poster",
			"Karton atau board untuk materi display yang memerlukan bentuk lebih kaku",
			"Vinyl, kain, atau media format lebar sesuai tempat pemasangan",
		],
		techniques: [
			"Cetak digital untuk variasi format dan data desain berbasis file",
			"Offset untuk materi lembaran dengan spesifikasi yang sesuai",
			"Cetak format lebar untuk media yang membutuhkan ukuran besar",
		],
		filePreparation: [
			"Sesuaikan hierarki informasi dengan jarak baca dan lama audiens melihat materi.",
			"Siapkan ukuran jadi, bleed, area aman, serta resolusi gambar sesuai aplikasi.",
			"Periksa kode QR, tanggal, syarat program, dan teks sebelum mengirim file final.",
		],
		consultations: [
			"Tempat penggunaan, jarak pandang, masa pakai, dan cara pemasangan.",
			"Material, finishing, ukuran, serta kesesuaian dengan lingkungan.",
			"Komponen display atau rangka yang termasuk dalam kebutuhan dan spesifikasi file-nya.",
		],
		relatedArticleIds: ["mengenal-digital-printing"],
	},
];

export function getProductCategoryName(slug: ProductCategorySlug): string {
	const category = productCategories.find((item) => item.slug === slug);
	if (!category) throw new Error(`Kategori produk tidak dikenal: ${slug}`);
	return category.name;
}

export function productPath(slug: string): string {
	return `/produk/${slug}/`;
}
