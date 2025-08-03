import { currentUser } from "@clerk/nextjs/server";
import { db } from "./prisma"; // Pastikan path ini sesuai dengan struktur proyek Anda

export const checkUser = async () => {
  const user = await currentUser();

  if (!user) {
    console.log("No user found from Clerk."); // Tambahan log untuk debug
    return null;
  }

  try {
    const loggedInUser = await db.user.findUnique({
      where: {
        clerkUserId: user.id,
      },
    });

    if (loggedInUser) {
      console.log("User already exists in DB:", loggedInUser); // Tambahan log untuk debug
      return loggedInUser;
    }

    console.log("User not found in DB, creating new user..."); // Tambahan log untuk debug
    const name = `${user.firstName} ${user.lastName}`;
    const newUser = await db.user.create({
      data: {
        clerkUserId: user.id,
        name,
        imageUrl: user.imageUrl,
        email: user.emailAddresses[0].emailAddress,
      },
    });

    console.log("New user created successfully:", newUser); // Tambahan log untuk debug
    return newUser;
  } catch (error) {
    // --- UBAH BAGIAN INI ---
    console.error("An error occurred during DB operation:");
    console.error(error); // Cetak seluruh objek error
    if (error.message) {
      console.error("Error message:", error.message);
    }
    if (error.stack) {
      console.error("Error stack:", error.stack);
    }
    // ----------------------
    return null; // Penting untuk mengembalikan sesuatu jika ada error
  }
};
