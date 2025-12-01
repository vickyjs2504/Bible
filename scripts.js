const STORAGE_KEYS = {
    BOOKMARKS: "bible-bookmarks",
    NOTES: "bible-notes",
    CACHED_CHAPTERS: "bible-cached-chapters",
};

const BIBLE_BOOKS = {
    oldTestament: [
        { name: "Genesis", chapters: 50, abbreviation: "GEN" },
        { name: "Exodus", chapters: 40, abbreviation: "EXO" },
        { name: "Leviticus", chapters: 27, abbreviation: "LEV" },
        { name: "Numbers", chapters: 36, abbreviation: "NUM" },
        { name: "Deuteronomy", chapters: 34, abbreviation: "DEU" },
        { name: "Joshua", chapters: 24, abbreviation: "JOS" },
        { name: "Judges", chapters: 21, abbreviation: "JDG" },
        { name: "Ruth", chapters: 4, abbreviation: "RUT" },
        { name: "1 Samuel", chapters: 31, abbreviation: "1SA" },
        { name: "2 Samuel", chapters: 24, abbreviation: "2SA" },
        { name: "1 Kings", chapters: 22, abbreviation: "1KI" },
        { name: "2 Kings", chapters: 25, abbreviation: "2KI" },
        { name: "1 Chronicles", chapters: 29, abbreviation: "1CH" },
        { name: "2 Chronicles", chapters: 36, abbreviation: "2CH" },
        { name: "Ezra", chapters: 10, abbreviation: "EZR" },
        { name: "Nehemiah", chapters: 13, abbreviation: "NEH" },
        { name: "Esther", chapters: 10, abbreviation: "EST" },
        { name: "Job", chapters: 42, abbreviation: "JOB" },
        { name: "Psalms", chapters: 150, abbreviation: "PSA" },
        { name: "Proverbs", chapters: 31, abbreviation: "PRO" },
        { name: "Ecclesiastes", chapters: 12, abbreviation: "ECC" },
        { name: "Song of Solomon", chapters: 8, abbreviation: "SNG" },
        { name: "Isaiah", chapters: 66, abbreviation: "ISA" },
        { name: "Jeremiah", chapters: 52, abbreviation: "JER" },
        { name: "Lamentations", chapters: 5, abbreviation: "LAM" },
        { name: "Ezekiel", chapters: 48, abbreviation: "EZK" },
        { name: "Daniel", chapters: 12, abbreviation: "DAN" },
        { name: "Hosea", chapters: 14, abbreviation: "HOS" },
        { name: "Joel", chapters: 3, abbreviation: "JOL" },
        { name: "Amos", chapters: 9, abbreviation: "AMO" },
        { name: "Obadiah", chapters: 1, abbreviation: "OBA" },
        { name: "Jonah", chapters: 4, abbreviation: "JON" },
        { name: "Micah", chapters: 7, abbreviation: "MIC" },
        { name: "Nahum", chapters: 3, abbreviation: "NAM" },
        { name: "Habakkuk", chapters: 3, abbreviation: "HAB" },
        { name: "Zephaniah", chapters: 3, abbreviation: "ZEP" },
        { name: "Haggai", chapters: 2, abbreviation: "HAG" },
        { name: "Zechariah", chapters: 13, abbreviation: "ZEC" },
        { name: "Malachi", chapters: 4, abbreviation: "MAL" },
    ],
    newTestament: [
        { name: "Matthew", chapters: 28, abbreviation: "MAT" },
        { name: "Mark", chapters: 16, abbreviation: "MRK" },
        { name: "Luke", chapters: 24, abbreviation: "LUK" },
        { name: "John", chapters: 21, abbreviation: "JHN" },
        { name: "Acts", chapters: 28, abbreviation: "ACT" },
        { name: "Romans", chapters: 16, abbreviation: "ROM" },
        { name: "1 Corinthians", chapters: 16, abbreviation: "1CO" },
        { name: "2 Corinthians", chapters: 13, abbreviation: "2CO" },
        { name: "Galatians", chapters: 6, abbreviation: "GAL" },
        { name: "Ephesians", chapters: 6, abbreviation: "EPH" },
        { name: "Philippians", chapters: 4, abbreviation: "PHP" },
        { name: "Colossians", chapters: 4, abbreviation: "COL" },
        { name: "1 Thessalonians", chapters: 5, abbreviation: "1TH" },
        { name: "2 Thessalonians", chapters: 3, abbreviation: "2TH" },
        { name: "1 Timothy", chapters: 6, abbreviation: "1TI" },
        { name: "2 Timothy", chapters: 4, abbreviation: "2TI" },
        { name: "Titus", chapters: 3, abbreviation: "TIT" },
        { name: "Philemon", chapters: 1, abbreviation: "PHM" },
        { name: "Hebrews", chapters: 13, abbreviation: "HEB" },
        { name: "James", chapters: 5, abbreviation: "JAS" },
        { name: "1 Peter", chapters: 5, abbreviation: "1PE" },
        { name: "2 Peter", chapters: 3, abbreviation: "2PE" },
        { name: "1 John", chapters: 5, abbreviation: "1JN" },
        { name: "2 John", chapters: 1, abbreviation: "2JN" },
        { name: "3 John", chapters: 1, abbreviation: "3JN" },
        { name: "Jude", chapters: 1, abbreviation: "JUD" },
        { name: "Revelation", chapters: 22, abbreviation: "REV" },
    ],
};

const elements = {};
let state = {
    currentBook: null,
    currentChapter: null,
    currentTestament: "old",
    bookmarks: [],
    notes: [],
    cachedChapters: {},
    filteredBooks: [],
    editingBookmarkId: null,
    editingNoteId: null,
};

document.addEventListener("DOMContentLoaded", () => {
    cacheDom();
    attachEvents();
    bootstrapData();
    renderBooksMenu();
});

function cacheDom() {
    elements.booksList = document.getElementById("books-list");
    elements.booksSearch = document.getElementById("books-search");
    elements.readingTitle = document.getElementById("reading-title");
    elements.chapterContent = document.getElementById("chapter-content");
    elements.chapterImages = document.getElementById("chapter-images");
    elements.addBookmarkBtn = document.getElementById("add-bookmark-btn");
    elements.addNoteBtn = document.getElementById("add-note-btn");
    elements.prevChapterBtn = document.getElementById("prev-chapter-btn");
    elements.nextChapterBtn = document.getElementById("next-chapter-btn");
    elements.manageBookmarksBtn = document.getElementById("manage-bookmarks-btn");
    elements.bookmarksSection = document.getElementById("bookmarks-section");
    elements.bookmarksList = document.getElementById("bookmarks-list");
    elements.closeBookmarksBtn = document.getElementById("close-bookmarks-btn");
    elements.bookmarkModal = document.getElementById("bookmark-modal");
    elements.bookmarkForm = document.getElementById("bookmark-form");
    elements.bookmarkModalTitle = document.getElementById("bookmark-modal-title");
    elements.bookmarkReference = document.getElementById("bookmark-reference");
    elements.bookmarkNote = document.getElementById("bookmark-note");
    elements.noteModal = document.getElementById("note-modal");
    elements.noteForm = document.getElementById("note-form");
    elements.noteModalTitle = document.getElementById("note-modal-title");
    elements.noteReference = document.getElementById("note-reference");
    elements.noteContent = document.getElementById("note-content");
    elements.imageModal = document.getElementById("image-modal");
    elements.modalImage = document.getElementById("modal-image");
    elements.testamentTabs = document.querySelectorAll(".testament-tab");
    elements.mobileMenuToggle = document.getElementById("mobile-menu-toggle");
    elements.booksPanel = document.querySelector(".books-panel");
}

function attachEvents() {
    elements.booksSearch.addEventListener("input", handleSearch);
    elements.addBookmarkBtn.addEventListener("click", () => openBookmarkModal());
    elements.addNoteBtn.addEventListener("click", () => openNoteModal());
    elements.prevChapterBtn.addEventListener("click", () => navigateChapter(-1));
    elements.nextChapterBtn.addEventListener("click", () => navigateChapter(1));
    elements.manageBookmarksBtn.addEventListener("click", () => toggleBookmarksPanel());
    elements.closeBookmarksBtn.addEventListener("click", () => toggleBookmarksPanel(false));
    elements.bookmarkForm.addEventListener("submit", handleBookmarkSubmit);
    elements.noteForm.addEventListener("submit", handleNoteSubmit);
    
    elements.testamentTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const testament = tab.dataset.testament;
            state.currentTestament = testament;
            elements.testamentTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            renderBooksMenu();
        });
    });

    elements.mobileMenuToggle?.addEventListener("click", () => {
        elements.booksPanel.classList.toggle("mobile-open");
    });

    document.querySelectorAll("dialog [data-close]").forEach((btn) =>
        btn.addEventListener("click", (event) => {
            const dialog = event.target.closest("dialog");
            dialog?.close();
        })
    );
}

function bootstrapData() {
    state.bookmarks = readStorage(STORAGE_KEYS.BOOKMARKS, []);
    state.notes = readStorage(STORAGE_KEYS.NOTES, []);
    state.cachedChapters = readStorage(STORAGE_KEYS.CACHED_CHAPTERS, {});
}

function readStorage(key, fallback = []) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function renderBooksMenu() {
    const books = BIBLE_BOOKS[state.currentTestament === "old" ? "oldTestament" : "newTestament"];
    state.filteredBooks = [...books];

    if (elements.booksSearch.value) {
        handleSearch({ target: { value: elements.booksSearch.value } });
        return;
    }

    elements.booksList.innerHTML = books
        .map(
            (book) => `
        <div class="book-item">
            <div class="book-header" data-book="${book.name}">
                <h3>${book.name}</h3>
                <span class="book-chapters">${book.chapters} chapters</span>
            </div>
            <div class="chapters-grid" id="chapters-${book.name.replace(/\s+/g, "-")}" style="display:none;">
                ${Array.from({ length: book.chapters }, (_, i) => i + 1)
                    .map(
                        (chapterNum) => `
                    <button class="chapter-btn" data-book="${book.name}" data-chapter="${chapterNum}">
                        ${chapterNum}
                    </button>
                `
                    )
                    .join("")}
            </div>
        </div>
    `
        )
        .join("");

    elements.booksList.querySelectorAll(".book-header").forEach((header) => {
        header.addEventListener("click", () => {
            const bookName = header.dataset.book;
            const chaptersDiv = document.getElementById(`chapters-${bookName.replace(/\s+/g, "-")}`);
            const isOpen = chaptersDiv.style.display !== "none";
            chaptersDiv.style.display = isOpen ? "none" : "grid";
            header.classList.toggle("expanded", !isOpen);
        });
    });

    elements.booksList.querySelectorAll(".chapter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const book = btn.dataset.book;
            const chapter = parseInt(btn.dataset.chapter);
            loadChapter(book, chapter);
        });
    });
}

function handleSearch(event) {
    const query = event.target.value.toLowerCase().trim();
    
    if (!query) {
        renderBooksMenu();
        return;
    }

    const allBooks = [...BIBLE_BOOKS.oldTestament, ...BIBLE_BOOKS.newTestament];
    const results = [];

    allBooks.forEach((book) => {
        const bookNameLower = book.name.toLowerCase();
        if (bookNameLower.includes(query)) {
            results.push({ book, matched: "book" });
        } else {
            const chapters = Array.from({ length: book.chapters }, (_, i) => i + 1);
            chapters.forEach((chapterNum) => {
                if (query.includes(chapterNum.toString()) || chapterNum.toString().includes(query)) {
                    if (!results.find((r) => r.book.name === book.name && r.chapter === chapterNum)) {
                        results.push({ book, chapter: chapterNum, matched: "chapter" });
                    }
                }
            });
        }
    });

    if (results.length === 0) {
        elements.booksList.innerHTML = `<p class="empty-state">No results found for "${query}"</p>`;
        return;
    }

    elements.booksList.innerHTML = results
        .map((result) => {
            if (result.matched === "book") {
                const chapters = Array.from({ length: result.book.chapters }, (_, i) => i + 1)
        .map(
                        (chapterNum) => `
                    <button class="chapter-btn" data-book="${result.book.name}" data-chapter="${chapterNum}">
                        ${chapterNum}
                    </button>
                `
                    )
                    .join("");

                return `
                    <div class="book-item">
                        <div class="book-header" data-book="${result.book.name}">
                            <h3>${result.book.name}</h3>
                            <span class="book-chapters">${result.book.chapters} chapters</span>
                        </div>
                        <div class="chapters-grid" id="chapters-${result.book.name.replace(/\s+/g, "-")}" style="display:grid;">
                            ${chapters}
                        </div>
                    </div>
                `;
            } else {
                return `
                    <div class="book-item">
                        <div class="book-header" data-book="${result.book.name}">
                            <h3>${result.book.name}</h3>
                            <span class="book-chapters">Chapter ${result.chapter}</span>
            </div>
                        <div class="chapters-grid" style="display:grid;">
                            <button class="chapter-btn highlight" data-book="${result.book.name}" data-chapter="${result.chapter}">
                                ${result.chapter}
                            </button>
            </div>
        </div>
                `;
            }
        })
        .join("");

    elements.booksList.querySelectorAll(".chapter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const book = btn.dataset.book;
            const chapter = parseInt(btn.dataset.chapter);
            loadChapter(book, chapter);
        });
    });
}

async function loadChapter(bookName, chapterNum) {
    state.currentBook = bookName;
    state.currentChapter = chapterNum;

    elements.readingTitle.textContent = `${bookName} ${chapterNum}`;
    elements.chapterContent.innerHTML = `<p class="loading">Loading chapter...</p>`;
    elements.addBookmarkBtn.style.display = "block";
    elements.addNoteBtn.style.display = "block";
    document.querySelector(".chapter-navigation").style.display = "flex";

    const cacheKey = `${bookName}-${chapterNum}`;
    
    if (state.cachedChapters[cacheKey]) {
        displayChapter(state.cachedChapters[cacheKey], bookName, chapterNum);
        loadChapterImages(bookName, chapterNum);
        return;
    }

    try {
        const apiBookName = bookName.toLowerCase().replace(/\s+/g, "+");
        const apiUrl = `https://bible-api.com/${apiBookName}+${chapterNum}`;
        
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Failed to fetch chapter");
        
        const data = await response.json();
        
        state.cachedChapters[cacheKey] = data;
        writeStorage(STORAGE_KEYS.CACHED_CHAPTERS, state.cachedChapters);
        
        displayChapter(data, bookName, chapterNum);
        loadChapterImages(bookName, chapterNum);
    } catch (error) {
        console.error("Error loading chapter:", error);
        elements.chapterContent.innerHTML = `
            <p class="error">Error loading chapter. Please try again later.</p>
            <p class="error-detail">${error.message}</p>
        `;
    }

    updateNavigationButtons();
}

function displayChapter(data, bookName, chapterNum) {
    if (!data.verses || !Array.isArray(data.verses)) {
        elements.chapterContent.innerHTML = `<p class="error">Invalid chapter data format.</p>`;
        return;
    }

    const versesHtml = data.verses
        .map((verse, index) => {
            const verseNum = verse.verse || index + 1;
            const verseText = verse.text || "";
            const verseRef = `${bookName} ${chapterNum}:${verseNum}`;
            const note = state.notes.find((n) => n.reference === verseRef);
            const noteIcon = note ? '<span class="note-indicator" title="Has note">📝</span>' : '';

            return `
                <div class="verse" data-verse-ref="${verseRef}">
                    <span class="verse-number">${verseNum}</span>
                    <span class="verse-text">${verseText}</span>
                    ${noteIcon}
                    ${note ? `<div class="verse-note">Note: ${note.content}</div>` : ''}
                </div>
            `;
        })
        .join("");

    elements.chapterContent.innerHTML = `
        <div class="chapter-header">
            <h2>${bookName} ${chapterNum}</h2>
        </div>
        <div class="verses-container">
            ${versesHtml}
        </div>
    `;

    elements.chapterContent.querySelectorAll(".verse").forEach((verseEl) => {
        verseEl.addEventListener("click", () => {
            const verseRef = verseEl.dataset.verseRef;
            openNoteModal(verseRef);
        });
    });

    highlightSearchResults();
}

function loadChapterImages(bookName, chapterNum) {
    const searchTerms = `${bookName} Bible chapter ${chapterNum}`;
    const unsplashUrl = `https://source.unsplash.com/800x400/?${encodeURIComponent(searchTerms)}`;
    
    elements.chapterImages.innerHTML = `
        <div class="chapter-image-item">
            <img src="${unsplashUrl}" alt="${bookName} ${chapterNum}" 
                 loading="lazy" 
                 data-image-url="${unsplashUrl}"
                 onerror="this.src='https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800'; this.dataset.imageUrl='https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800'" />
        </div>
    `;
    elements.chapterImages.style.display = "block";
    
    const imageEl = elements.chapterImages.querySelector('img');
    if (imageEl) {
        imageEl.addEventListener('click', () => {
            openImageModal(imageEl.dataset.imageUrl || imageEl.src);
        });
    }
}

function openImageModal(imageUrl) {
    elements.modalImage.src = imageUrl;
    elements.imageModal.showModal();
}

window.openImageModal = openImageModal;

function navigateChapter(direction) {
    if (!state.currentBook || !state.currentChapter) return;

    const books = [...BIBLE_BOOKS.oldTestament, ...BIBLE_BOOKS.newTestament];
    const currentBookIndex = books.findIndex((b) => b.name === state.currentBook);
    
    if (currentBookIndex === -1) return;

    const currentBook = books[currentBookIndex];
    let newChapter = state.currentChapter + direction;
    let newBook = state.currentBook;

    if (newChapter < 1) {
        if (currentBookIndex > 0) {
            const prevBook = books[currentBookIndex - 1];
            newBook = prevBook.name;
            newChapter = prevBook.chapters;
        } else {
            return;
        }
    } else if (newChapter > currentBook.chapters) {
        if (currentBookIndex < books.length - 1) {
            const nextBook = books[currentBookIndex + 1];
            newBook = nextBook.name;
            newChapter = 1;
    } else {
            return;
        }
    }

    loadChapter(newBook, newChapter);
}

function updateNavigationButtons() {
    if (!state.currentBook || !state.currentChapter) return;

    const books = [...BIBLE_BOOKS.oldTestament, ...BIBLE_BOOKS.newTestament];
    const currentBookIndex = books.findIndex((b) => b.name === state.currentBook);
    
    if (currentBookIndex === -1) return;

    const currentBook = books[currentBookIndex];
    elements.prevChapterBtn.disabled = currentBookIndex === 0 && state.currentChapter === 1;
    elements.nextChapterBtn.disabled = 
        currentBookIndex === books.length - 1 && state.currentChapter === currentBook.chapters;
}

function openBookmarkModal(bookmarkId = null) {
    if (!state.currentBook || !state.currentChapter) {
        alert("Please select a chapter first.");
        return;
    }

    state.editingBookmarkId = bookmarkId;
    const reference = `${state.currentBook} ${state.currentChapter}`;
    elements.bookmarkReference.value = reference;

    if (bookmarkId) {
        const bookmark = state.bookmarks.find((b) => b.id === bookmarkId);
        if (bookmark) {
            elements.bookmarkModalTitle.textContent = "Edit Bookmark";
            elements.bookmarkNote.value = bookmark.note || "";
        }
    } else {
        elements.bookmarkModalTitle.textContent = "Add Bookmark";
        elements.bookmarkNote.value = "";
    }

    elements.bookmarkModal.showModal();
}

function handleBookmarkSubmit(event) {
    event.preventDefault();
    
    const reference = elements.bookmarkReference.value;
    const note = elements.bookmarkNote.value.trim();
    const book = state.currentBook;
    const chapter = state.currentChapter;

    if (!reference || !book || !chapter) return;

    if (state.editingBookmarkId) {
        state.bookmarks = state.bookmarks.map((b) =>
            b.id === state.editingBookmarkId
                ? { ...b, reference, note, book, chapter, updatedAt: new Date().toISOString() }
                : b
        );
    } else {
        const existing = state.bookmarks.find(
            (b) => b.book === book && b.chapter === chapter
        );
        if (existing) {
            alert("This chapter is already bookmarked. Edit the existing bookmark instead.");
            elements.bookmarkModal.close();
            return;
        }

        state.bookmarks.push({
            id: crypto.randomUUID(),
            reference,
            note,
            book,
            chapter,
            createdAt: new Date().toISOString(),
        });
    }

    writeStorage(STORAGE_KEYS.BOOKMARKS, state.bookmarks);
    elements.bookmarkModal.close();
    state.editingBookmarkId = null;
    
    if (elements.bookmarksSection.style.display !== "none") {
        renderBookmarks();
    }
}

function openNoteModal(verseRef = null) {
    if (!verseRef && (!state.currentBook || !state.currentChapter)) {
        alert("Please select a chapter first.");
        return;
    }

    const reference = verseRef || `${state.currentBook} ${state.currentChapter}:1`;
    elements.noteReference.value = reference;

    const existingNote = state.notes.find((n) => n.reference === reference);
    state.editingNoteId = existingNote ? existingNote.id : null;

    if (existingNote) {
        elements.noteModalTitle.textContent = "Edit Note";
        elements.noteContent.value = existingNote.content || "";
    } else {
        elements.noteModalTitle.textContent = "Add Note";
        elements.noteContent.value = "";
    }

    elements.noteModal.showModal();
}

function handleNoteSubmit(event) {
    event.preventDefault();
    
    const reference = elements.noteReference.value;
    const content = elements.noteContent.value.trim();

    if (!reference || !content) return;

    if (state.editingNoteId) {
        state.notes = state.notes.map((n) =>
            n.id === state.editingNoteId
                ? { ...n, reference, content, updatedAt: new Date().toISOString() }
                : n
        );
    } else {
        state.notes.push({
        id: crypto.randomUUID(),
            reference,
            content,
            createdAt: new Date().toISOString(),
        });
    }

    writeStorage(STORAGE_KEYS.NOTES, state.notes);
    elements.noteModal.close();
    state.editingNoteId = null;

    if (state.currentBook && state.currentChapter) {
        loadChapter(state.currentBook, state.currentChapter);
    }
}

function toggleBookmarksPanel(show = null) {
    const isVisible = elements.bookmarksSection.style.display !== "none";
    const shouldShow = show !== null ? show : !isVisible;
    
    elements.bookmarksSection.style.display = shouldShow ? "block" : "none";
    
    if (shouldShow) {
        renderBookmarks();
        elements.bookmarksSection.scrollIntoView({ behavior: "smooth" });
    }
}

function renderBookmarks() {
    if (!state.bookmarks.length) {
        elements.bookmarksList.innerHTML = `<p class="empty-state">No bookmarks yet. Add one to get started.</p>`;
        return;
    }

    elements.bookmarksList.innerHTML = state.bookmarks
        .map(
            (bookmark) => `
        <div class="bookmark-item">
            <div class="bookmark-content">
                <h3>${bookmark.reference}</h3>
                ${bookmark.note ? `<p>${bookmark.note}</p>` : ""}
                <small>Added: ${new Date(bookmark.createdAt).toLocaleDateString()}</small>
            </div>
            <div class="bookmark-actions">
                <button class="btn ghost small" onclick="loadBookmarkChapter('${bookmark.book}', ${bookmark.chapter})">Read</button>
                <button class="btn ghost small" onclick="openBookmarkModal('${bookmark.id}')">Edit</button>
                <button class="btn ghost small" onclick="deleteBookmark('${bookmark.id}')">Delete</button>
            </div>
        </div>
    `
        )
        .join("");
}

window.loadBookmarkChapter = function(book, chapter) {
    loadChapter(book, parseInt(chapter));
    toggleBookmarksPanel(false);
    elements.chapterContent.scrollIntoView({ behavior: "smooth" });
};

window.deleteBookmark = function(id) {
    if (!confirm("Delete this bookmark?")) return;
    state.bookmarks = state.bookmarks.filter((b) => b.id !== id);
    writeStorage(STORAGE_KEYS.BOOKMARKS, state.bookmarks);
    renderBookmarks();
};

function highlightSearchResults() {
    const searchQuery = elements.booksSearch.value.toLowerCase().trim();
    if (!searchQuery || searchQuery.length < 2) return;

    const verses = elements.chapterContent.querySelectorAll(".verse-text");
    verses.forEach((verseEl) => {
        const text = verseEl.textContent;
        if (text.toLowerCase().includes(searchQuery)) {
            verseEl.classList.add("highlighted");
            const regex = new RegExp(`(${searchQuery})`, "gi");
            verseEl.innerHTML = text.replace(regex, '<mark>$1</mark>');
        }
    });
}
