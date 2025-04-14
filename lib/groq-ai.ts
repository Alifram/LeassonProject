"use server"
import { v4 as uuidv4 } from "uuid"
import { prisma } from "./prisma"

// Tipe untuk pesan chat
export type Message = {
  role: "user" | "assistant"
  content: string
}

// Daftar topik yang relevan dengan TeenCode
const RELEVANT_TOPICS = [
  // Topik utama
  "kelas",
  "course",
  "bootcamp",
  "pelatihan",
  "belajar",
  "coding",
  "programming",
  "kursus",
  "workshop",
  "webinar",
  "event",
  "acara",
  "mentor",
  "pengajar",
  "instruktur",
  "artikel",
  "blog",
  "tutorial",
  "materi",
  "silabus",
  "kurikulum",

  // Informasi pendiri
  "pendiri",
  "founder",
  "ceo",
  "pemilik",
  "owner",
  "direktur",
  "pemimpin",
  "yang punya",
  "bos",
  "ketua",
  "kepala",

  // Teknologi dan bahasa pemrograman
  "javascript",
  "python",
  "java",
  "html",
  "css",
  "react",
  "node",
  "web",
  "mobile",
  "android",
  "ios",
  "flutter",
  "database",
  "sql",
  "nosql",
  "frontend",
  "backend",
  "fullstack",
  "ui",
  "ux",
  "design",
  "game",
  "ai",
  "machine learning",
  "data science",

  // Informasi platform
  "teencode",
  "harga",
  "biaya",
  "diskon",
  "promo",
  "pendaftaran",
  "daftar",
  "registrasi",
  "jadwal",
  "waktu",
  "durasi",
  "sertifikat",
  "testimoni",
  "review",
  "ulasan",
  "pembayaran",
  "midtrans",
  "transfer",
  "bank",
  "kartu kredit",
  "e-wallet",

  // Pertanyaan umum
  "faq",
  "pertanyaan",
  "tanya",
  "jawab",
  "bantuan",
  "help",
  "kontak",
  "hubungi",
  "email",
  "telepon",
  "whatsapp",
  "alamat",
  "lokasi",
  "online",
  "offline",
  "tatap muka",
]

// Fungsi untuk memeriksa apakah pertanyaan relevan dengan topik TeenCode
function isRelevantQuestion(question: string): boolean {
  const lowercaseQuestion = question.toLowerCase()

  // Periksa apakah pertanyaan mengandung kata-kata yang relevan
  return RELEVANT_TOPICS.some((topic) => lowercaseQuestion.includes(topic))
}

// Fungsi untuk memeriksa apakah pertanyaan tentang pendiri
function isFounderQuestion(question: string): boolean {
  const lowercaseQuestion = question.toLowerCase()
  const founderKeywords = [
    "pendiri",
    "founder",
    "ceo",
    "pemilik",
    "owner",
    "direktur",
    "pemimpin",
    "yang punya",
    "bos",
    "ketua",
    "kepala",
    "siapa yang mendirikan",
    "siapa yang membuat",
    "siapa yang menciptakan",
    "siapa yang membangun",
    "siapa dibalik",
    "siapa yang mengelola",
  ]

  return founderKeywords.some((keyword) => lowercaseQuestion.includes(keyword))
}

// Fungsi untuk memformat harga
function formatPrice(price: number | string | null): string {
  if (price === null) return "Gratis"

  // Konversi ke number jika string
  const numPrice = typeof price === "string" ? Number.parseFloat(price) : price

  // Format dengan pemisah ribuan
  return new Intl.NumberFormat("id-ID", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numPrice)
}

// Fungsi untuk mendapatkan data dari database berdasarkan query
async function getDatabaseContext(query: string): Promise<string> {
  try {
    console.log("🔍 Mencari konteks database untuk query:", query)
    // Konversi query ke lowercase untuk pencarian yang lebih baik
    const lowercaseQuery = query.toLowerCase()
    let context = ""
    let hasEvent = false
    let hasCourse = false
    let hasArticle = false
    let hasMentor = false
    let hasFaq = false

    // Cek apakah query berkaitan dengan kelas/course
    if (
      lowercaseQuery.includes("kelas") ||
      lowercaseQuery.includes("course") ||
      lowercaseQuery.includes("bootcamp") ||
      lowercaseQuery.includes("pelatihan")
    ) {
      console.log("📚 Mencari data kelas/course...")
      try {
        const courses = await prisma.courses.findMany({
          where: {
            deleted_at: null,
            is_active: true,
          },
          include: {
            mentors: true,
            course_types: true,
            course_category_pivot: {
              include: {
                course_categories: true,
              },
            },
            course_syllabus: true,
            course_tool_pivot: {
              include: {
                tools: true,
              },
            },
          },
          take: 5, // Batasi jumlah hasil untuk menghindari konteks terlalu besar
        })

        console.log(`✅ Ditemukan ${courses.length} kelas/course`)

        if (courses.length > 0) {
          hasCourse = true
          context += "**Kelas:** "
          courses.forEach((course : any, index : any) => {
            if (index > 0) context += " "

            const categories = course.course_category_pivot.map((pivot: any) => pivot.course_categories.name).join(", ")

            const tools = course.course_tool_pivot.map((pivot:any) => pivot.tools.name).join(", ")

            const syllabus = course.course_syllabus.map((item: any) => item.title).join(", ")

            // Ambil tipe kelas pertama saja untuk simplifikasi
            const courseType = course.course_types.length > 0 ? course.course_types[0] : null
            const typeLabel = courseType
              ? courseType.type === "group"
                ? "Kelas Grup"
                : courseType.type === "private"
                  ? "Kelas Private"
                  : "Kelas Batch"
              : ""

            const price = courseType
              ? courseType.is_discount && courseType.discount
                ? Number(courseType.normal_price) - Number(courseType.discount)
                : Number(courseType.normal_price)
              : 0

            context += `* ${course.title}: Rp ${formatPrice(price)} (${typeLabel}, level: ${course.level}, mentor: ${course.mentors.name}`

            if (tools) context += `, tools: ${tools}`
            if (syllabus) context += `, silabus: ${syllabus}`

            context += `) `
          })
          context += "\n"
        }
      } catch (error) {
        console.error("❌ Error saat mengambil data kelas:", error)
      }
    }

    // Cek apakah query berkaitan dengan event
    if (
      lowercaseQuery.includes("event") ||
      lowercaseQuery.includes("acara") ||
      lowercaseQuery.includes("webinar") ||
      lowercaseQuery.includes("workshop")
    ) {
      console.log("🎫 Mencari data event...")
      try {
        const events = await prisma.events.findMany({
          where: {
            deleted_at: null,
            is_active: true,
            end_date: {
              gte: new Date(), // Hanya event yang belum berakhir
            },
          },
          include: {
            mentors: true,
          },
          take: 5,
        })

        console.log(`✅ Ditemukan ${events.length} event`)

        if (events.length > 0) {
          hasEvent = true
          context += "**Event:** "
          events.forEach((event : any, index : any) => {
            if (index > 0) context += " "

            const startDate = event.start_date.toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })

            const price = event.price ? Number(event.price) : null

            context += `* ${event.title}: Rp ${formatPrice(price)} (tanggal: ${startDate}, mentor: ${event.mentors.name}) `
          })
          context += "\n"
        }
      } catch (error) {
        console.error("❌ Error saat mengambil data event:", error)
      }
    }

    // Cek apakah query berkaitan dengan mentor
    if (
      lowercaseQuery.includes("mentor") ||
      lowercaseQuery.includes("pengajar") ||
      lowercaseQuery.includes("instruktur")
    ) {
      console.log("👨‍🏫 Mencari data mentor...")
      try {
        const mentors = await prisma.mentors.findMany({
          where: {
            deleted_at: null,
          },
          take: 5,
        })

        console.log(`✅ Ditemukan ${mentors.length} mentor`)

        if (mentors.length > 0) {
          hasMentor = true
          context += "**Mentor:** "
          mentors.forEach((mentor : any, index: any) => {
            if (index > 0) context += " "
            context += `* ${mentor.name} (${mentor.specialization}, ${mentor.city}) `
          })
          context += "\n"
        }
      } catch (error) {
        console.error("❌ Error saat mengambil data mentor:", error)
      }
    }

    // Cek apakah query berkaitan dengan artikel
    if (lowercaseQuery.includes("artikel") || lowercaseQuery.includes("blog") || lowercaseQuery.includes("tulisan")) {
      console.log("📝 Mencari data artikel...")
      try {
        const articles = await prisma.articles.findMany({
          where: {
            deleted_at: null,
          },
          include: {
            writers: true,
            article_category_pivot: {
              include: {
                article_categories: true,
              },
            },
          },
          take: 5,
        })

        console.log(`✅ Ditemukan ${articles.length} artikel`)

        if (articles.length > 0) {
          hasArticle = true
          context += "**Artikel:** "
          articles.forEach((article: any, index :any) => {
            if (index > 0) context += " "

            const categories = article.article_category_pivot.map((pivot: any) => pivot.article_categories.name).join(", ")

            context += `* ${article.title} (Penulis: ${article.writers.name}`
            if (categories) context += `, Kategori: ${categories}`
            context += `) `
          })
          context += "\n"
        }
      } catch (error) {
        console.error("❌ Error saat mengambil data artikel:", error)
      }
    }

    // Cek apakah query berkaitan dengan FAQ
    if (
      lowercaseQuery.includes("faq") ||
      lowercaseQuery.includes("pertanyaan") ||
      lowercaseQuery.includes("tanya") ||
      lowercaseQuery.includes("jawab")
    ) {
      console.log("❓ Mencari data FAQ...")
      try {
        const faqs = await prisma.faqs.findMany({
          where: {
            deleted_at: null,
            OR: [
              { question: { contains: query, mode: "insensitive" } },
              { answer: { contains: query, mode: "insensitive" } },
            ],
          },
          include: {
            faq_categories: true,
          },
          take: 5,
        })

        console.log(`✅ Ditemukan ${faqs.length} FAQ`)

        if (faqs.length > 0) {  
          hasFaq = true
          context += "**FAQ:** "
          faqs.forEach((faq: any, index: any) => {
            if (index > 0) context += " "
            context += `* ${faq.question} (${faq.faq_categories.name}) `
          })
          context += "\n"
        }
      } catch (error) {
        console.error("❌ Error saat mengambil data FAQ:", error)
      }
    }

    // Tambahkan intro jika ada data
    if (hasEvent || hasCourse || hasArticle || hasMentor || hasFaq) {
      context =
        "Berikut adalah informasi tentang " +
        [
          hasEvent ? "event" : null,
          hasCourse ? "kelas" : null,
          hasArticle ? "artikel" : null,
          hasMentor ? "mentor" : null,
          hasFaq ? "FAQ" : null,
        ]
          .filter(Boolean)
          .join(", ") +
        " yang tersedia di TeenCode:\n" +
        context
    }

    console.log("📊 Konteks database berhasil dibuat")
    return context || "Tidak ada informasi spesifik dari database untuk pertanyaan ini."
  } catch (error) {
    console.error("❌ Error utama saat mengambil data dari database:", error)
    return "Terjadi kesalahan saat mengambil data dari database."
  }
}

// Fungsi untuk berinteraksi dengan Groq AI API
export async function chatWithGroq(messages: Message[]): Promise<{ response: string }> {
  console.log("🤖 Memulai chatWithGroq...")
  try {
    const apiKey = process.env.GROQ_API_KEY

    if (!apiKey) {
      console.error("❌ GROQ_API_KEY tidak ditemukan")
      throw new Error("GROQ_API_KEY tidak ditemukan")
    }

    console.log("🔑 GROQ_API_KEY ditemukan")

    // Ambil pesan terakhir dari pengguna
    const lastUserMessage = messages.filter((msg) => msg.role === "user").pop()

    if (!lastUserMessage) {
      console.error("❌ Tidak ada pesan dari pengguna")
      throw new Error("Tidak ada pesan dari pengguna")
    }

    console.log("💬 Pesan terakhir pengguna:", lastUserMessage.content)

    // Periksa apakah pertanyaan tentang pendiri
    if (isFounderQuestion(lastUserMessage.content)) {
      console.log("👑 Pertanyaan tentang pendiri terdeteksi")

      // Simpan pertanyaan dan jawaban ke dalam tabel FAQ
      try {
        const kategori = await prisma.faq_categories.findFirst({
          where: {
            name: "Asisten Virtual",
            deleted_at: null,
          },
        })

        if (kategori) {
          await prisma.faqs.create({
            data: {
              id: uuidv4(),
              question: lastUserMessage.content,
              answer: "Pendiri TeenCode adalah Alamsyah Adhim Nugraha.",
              faq_category_id: kategori.id,
              created_at: new Date(),
              updated_at: new Date(),
            },
          })
          console.log("✅ Berhasil menyimpan pertanyaan pendiri ke database FAQ")
        }
      } catch (dbError) {
        console.error("❌ Error saat menyimpan ke database FAQ:", dbError)
      }

      return {
        response: "Pendiri TeenCode adalah Alamsyah Adhim Nugraha.",
      }
    }

    // Periksa apakah pertanyaan relevan dengan topik TeenCode
    const isRelevant = isRelevantQuestion(lastUserMessage.content)
    console.log(`🔍 Pertanyaan ${isRelevant ? "relevan" : "tidak relevan"} dengan topik TeenCode`)

    if (!isRelevant) {
      console.log("⚠️ Pertanyaan di luar topik TeenCode, mengembalikan respons default")
      return {
        response:
          "Maaf, saya hanya dapat menjawab pertanyaan seputar TeenCode, kursus pemrograman, event teknologi, dan topik pembelajaran IT. Silakan ajukan pertanyaan terkait layanan kami.",
      }
    }

    // Dapatkan konteks dari database berdasarkan pertanyaan pengguna
    console.log("🔍 Mendapatkan konteks database...")
    const databaseContext = await getDatabaseContext(lastUserMessage.content)
    console.log("📚 Konteks database:", databaseContext.substring(0, 100) + "...")

    console.log("🌐 Mengirim permintaan ke Groq API...")
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama3-8b-8192",
        messages: [
          {
            role: "system",
            content:
              "Kamu adalah asisten virtual TeenCode, platform belajar IT untuk remaja dan pemula di Indonesia. Berikan jawaban yang ramah, informatif, dan dalam Bahasa Indonesia. Jawaban sebaiknya singkat dan jelas. Gunakan informasi dari database berikut untuk menjawab pertanyaan pengguna:\n\n" +
              databaseContext +
              "\n\n" +
              "PENTING: Kamu HANYA boleh menjawab pertanyaan seputar TeenCode, kursus pemrograman, event teknologi, dan topik pembelajaran IT. Jika pengguna bertanya tentang topik lain, tolak dengan sopan dan arahkan kembali ke topik TeenCode. Berikan jawaban dalam format yang sederhana dan mudah dibaca, dengan menggunakan tanda bintang (*) untuk daftar dan tanda bold (**) untuk judul kategori. Jika ditanya tentang pendiri TeenCode, jawab bahwa pendirinya adalah Alamsyah Adhim Nugraha.",
          },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`❌ Groq API error: ${response.status} ${response.statusText}`, errorText)
      throw new Error(`Groq API error: ${response.statusText}. Details: ${errorText}`)
    }

    console.log("✅ Respons dari Groq API diterima")
    const data = await response.json()
    console.log("📊 Data respons:", JSON.stringify(data).substring(0, 100) + "...")

    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error("❌ Format respons Groq tidak valid:", data)
      throw new Error("Format respons Groq tidak valid")
    }

    const assistantResponse = data.choices[0].message.content
    console.log("🤖 Respons asisten:", assistantResponse.substring(0, 100) + "...")

    // Simpan pertanyaan dan jawaban ke dalam tabel FAQ
    console.log("💾 Menyimpan ke database FAQ...")
    try {
      const kategori = await prisma.faq_categories.findFirst({
        where: {
          name: "Asisten Virtual",
          deleted_at: null,
        },
      })

      if (!kategori) {
        console.error("❌ Kategori 'Asisten Virtual' tidak ditemukan di database")
        throw new Error("Kategori 'Asisten Virtual' tidak ditemukan di database.")
      }

      console.log("✅ Kategori FAQ ditemukan:", kategori.id)

      await prisma.faqs.create({
        data: {
          id: uuidv4(),
          question: lastUserMessage.content,
          answer: assistantResponse,
          faq_category_id: kategori.id,
          created_at: new Date(),
          updated_at: new Date(),
        },
      })
      console.log("✅ Berhasil menyimpan ke database FAQ")
    } catch (dbError) {
      console.error("❌ Error saat menyimpan ke database FAQ:", dbError)
      // Lanjutkan meskipun gagal menyimpan ke database
    }

    console.log("🎉 chatWithGroq selesai dengan sukses")
    return { response: assistantResponse }
  } catch (error) {
    // Tampilkan detail error lengkap
    console.error("❌ Error lengkap saat berkomunikasi dengan Groq AI:", error)

    // Jika error adalah instance dari Error, tampilkan stack trace
    if (error instanceof Error) {
      console.error("Stack trace:", error.stack)
      console.error("Error name:", error.name)
      console.error("Error message:", error.message)
    }

    return {
      response:
        "Maaf, terjadi kesalahan saat memproses permintaan Anda. Silakan coba lagi nanti. Error: " +
        (error instanceof Error ? error.message : String(error)),
    }
  }
}
