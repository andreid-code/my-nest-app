import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

@Injectable()
export class AppService {
  // 1. Buat daftar data profil simulasi
  private dataProfile = [
    { id: '1', nama: 'Andre', role: 'Admin', status: 'Aktif' },
    { id: '2', nama: 'Budi', role: 'Developer', status: 'Non-Aktif' },
    { id: '3', nama: 'Citra', role: 'Manager', status: 'Aktif' },
  ];

  getHello(): string {
    return 'Halo dari NestJS!';
  }

  /**
   * Method untuk mengambil semua data profil.
   */
  getAllProfiles() {
    return {
      message: 'Berhasil mengambil semua data profil',
      total: this.dataProfile.length,
      data: this.dataProfile,
    };
  }
  /**
   * Method untuk mencari profil pengguna berdasarkan ID.
   * @param {string} id - ID pengguna.
   */
  getProfileByID(id: string) {
    //mencari profil berdasarkan ID yang cocok dengan parameter id yang diberikan
    const hasil = this.dataProfile.find((user) => user.id === id);
    //jika tidak ditemukan, kembalikan pesan error
    if (!hasil) {
      return { message: `Profil dengan ID ${id} tidak ditemukan` };
    }
    return hasil;
  }

  /**
   * Method untuk menambah profil pengguna.
   * @param {object} profile - Data profil pengguna baru.
   */
  addProfile(dataBaru: {
    id: string;
    nama: string;
    role: string;
    status: string;
  }) {
    // 🔍 1. Cek apakah ID sudah ada di dalam array dataProfile
    const idSudahAda = this.dataProfile.some((user) => user.id === dataBaru.id);
    if (idSudahAda) {
      throw new BadRequestException(`ID sudah ada, gunakan ID lain`);
    }
    this.dataProfile.push(dataBaru);
    return {
      message: `Profil dengan ID ${dataBaru.id} berhasil ditambahkan`,
      data: dataBaru,
    };
  }

  /**
   * Method untuk memperbarui data profil berdasarkan ID.
   */
  updateProfile(
    id: string,
    dataUpdate: { nama?: string; role?: string; status?: string },
  ) {
    // 1. Cari indeks data berdasarkan ID
    const index = this.dataProfile.findIndex((user) => user.id === id);

    // 2. Cek dulu apakah data ditemukan
    if (index === -1) {
      throw new NotFoundException(`Profil dengan ID ${id} tidak ditemukan`);
    }

    // 3. Ambil data lama (aman karena index sudah pasti valid)
    const dataProfileLama = this.dataProfile[index];

    // 4. Buat objek data baru yang sudah diperbarui
    const dataProfileBaru = {
      ...dataProfileLama,
      ...dataUpdate,
    };

    // 5. Simpan kembali ke array
    this.dataProfile[index] = dataProfileBaru;

    return {
      message: `Profil dengan ID ${id} berhasil diperbarui`,
      data: dataProfileBaru,
    };
  }

  /**
   * Method untuk menghapus data profil berdasarkan ID.
   */
  deleteProfile(id: string) {
    // 1. Cari indeks data berdasarkan ID
    const profilAda = this.dataProfile.findIndex((user) => user.id === id);

    if (!profilAda) {
      throw new NotFoundException(`Profil dengan ID ${id} tidak ditemukan`);
    }

    // 2. Filter array: Simpan semua profil KECUALI yang ID-nya cocok
    this.dataProfile = this.dataProfile.filter((user) => user.id !== id);

    return {
      message: `Profil dengan ID ${id} berhasil dihapus`,
    };
  }
}
