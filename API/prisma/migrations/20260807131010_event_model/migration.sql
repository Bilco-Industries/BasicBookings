/*
  Warnings:

  - Added the required column `end` to the `event` table without a default value. This is not possible if the table is not empty.
  - Added the required column `start` to the `event` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `event` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "recurrenceCancellation" (
    "recurrenceCancellationId" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL,
    "eventId" INTEGER NOT NULL,
    CONSTRAINT "recurrenceCancellation_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "event" ("eventId") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_event" (
    "eventId" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "groupId" INTEGER NOT NULL,
    "allDay" BOOLEAN NOT NULL DEFAULT false,
    "rrule" TEXT,
    "title" TEXT NOT NULL,
    "start" DATETIME NOT NULL,
    "end" DATETIME NOT NULL,
    CONSTRAINT "event_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "group" ("groupId") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_event" ("eventId", "groupId") SELECT "eventId", "groupId" FROM "event";
DROP TABLE "event";
ALTER TABLE "new_event" RENAME TO "event";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
