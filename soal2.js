const NPM = "251713634";
const KELAS = "A";

function kirimDataServer(npm, kelas, isSuccess) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isSuccess) {
                resolve(`[Kelas ${kelas} - ${npm}] Data berhasil dikirim ke server!`);
            } else {
                reject(new Error("Koneksi jaringan terputus!"));
            }
        }, 500);
    });
}


async function prosesSinkronisasi(npm, kelas, isSuccess) {
    try {
        const hasil = await kirimDataServer(npm, kelas, isSuccess);
        console.log(hasil);
    } catch (error) {
        console.log(`[Kelas ${kelas} - ${npm}] Log Developer: ` + error.message);
        throw error;
    } finally {
        console.log(`[Kelas ${kelas} - ${npm}] [FINALLY] Menutup koneksi soket dan merilis memori...`);
    }
}


async function jalankanAplikasi() {
    try {
        await prosesSinkronisasi(NPM, KELAS, false);
    } catch (error) {
        console.log(`[Kelas ${KELAS} - ${NPM}] Global Handler menangkap re-throw: ` + error.message);
    }

    await prosesSinkronisasi(NPM, KELAS, true);
}

jalankanAplikasi();
