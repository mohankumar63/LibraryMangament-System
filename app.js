// Library Management System JavaScript
// Enhanced with animations and modern features

class LibraryManager {
    constructor() {
        this.books = [];
        this.members = [];
        this.transactions = [];
        this.nextBookId = 1;
        this.nextMemberId = 1;
        this.nextTransactionId = 1;
        this.editingBookId = null;
        this.editingMemberId = null;
        
        this.init();
    }

    // Initialize the application
    async init() {
        this.showLoadingScreen();
        
        // Simulate loading time for better UX
        await this.delay(2000);
        
        this.hideLoadingScreen();
        this.setupEventListeners();
        this.setDefaultDates();
        this.addSampleData();
        this.updateDashboard();
        this.updateAllTables();
        
        // Show main container with animation
        const container = document.getElementById('mainContainer');
        container.classList.add('show');
    }

    // Utility function for delays
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Loading screen functions
    showLoadingScreen() {
        document.getElementById('loadingScreen').style.display = 'flex';
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        loadingScreen.classList.add('fade-out');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }

    // Event listeners setup
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNavigation(tab);
            });
        });

        // Modal controls
        document.querySelectorAll('[data-modal]').forEach(btn => {
            btn.addEventListener('click', () => {
                const modalId = btn.dataset.modal;
                this.hideModal(modalId);
                this.resetForms();
            });
        });

        // Button event listeners
        this.setupButtonListeners();
        
        // Form submissions
        this.setupFormListeners();
        
        // Search functionality
        this.setupSearchListeners();
        
        // Modal backdrop click to close
        this.setupModalListeners();
        
        // Keyboard shortcuts
        this.setupKeyboardShortcuts();
    }

    setupButtonListeners() {
        document.getElementById('addBookBtn').addEventListener('click', () => {
            this.openAddBookModal();
        });

        document.getElementById('addMemberBtn').addEventListener('click', () => {
            this.openAddMemberModal();
        });

        document.getElementById('issueBookBtn').addEventListener('click', () => {
            this.openIssueBookModal();
        });

        document.getElementById('returnBookBtn').addEventListener('click', () => {
            this.openReturnBookModal();
        });
    }

    setupFormListeners() {
        document.getElementById('addBookForm').addEventListener('submit', (e) => {
            this.handleBookSubmit(e);
        });

        document.getElementById('addMemberForm').addEventListener('submit', (e) => {
            this.handleMemberSubmit(e);
        });

        document.getElementById('issueBookForm').addEventListener('submit', (e) => {
            this.handleIssueSubmit(e);
        });

        document.getElementById('returnBookForm').addEventListener('submit', (e) => {
            this.handleReturnSubmit(e);
        });
    }

    setupSearchListeners() {
        document.getElementById('bookSearch').addEventListener('input', (e) => {
            this.filterBooks(e.target.value);
        });

        document.getElementById('memberSearch').addEventListener('input', (e) => {
            this.filterMembers(e.target.value);
        });

        // Genre filter
        const genreFilter = document.getElementById('genreFilter');
        if (genreFilter) {
            genreFilter.addEventListener('change', (e) => {
                this.filterBooksByGenre(e.target.value);
            });
        }
    }

    setupModalListeners() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
                    this.hideModal(modal.id);
                    this.resetForms();
                }
            });
        });
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Escape key to close modals
            if (e.key === 'Escape') {
                this.closeActiveModal();
            }
            
            // Ctrl/Cmd + shortcuts
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 'b':
                        e.preventDefault();
                        this.openAddBookModal();
                        break;
                    case 'm':
                        e.preventDefault();
                        this.openAddMemberModal();
                        break;
                    case 'i':
                        e.preventDefault();
                        this.openIssueBookModal();
                        break;
                    case 'r':
                        e.preventDefault();
                        this.openReturnBookModal();
                        break;
                }
            }
        });
    }

    // Navigation handling
    handleNavigation(tab) {
        const section = tab.dataset.section;
        
        // Update active tab with animation
        document.querySelectorAll('.nav-tab').forEach(t => {
            t.classList.remove('active');
        });
        
        tab.classList.add('active');
        
        // Show section with animation
        this.showSection(section);
    }

    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section with animation
        const targetSection = document.getElementById(sectionId);
        targetSection.classList.add('active');
        
        // Update reports if needed
        if (sectionId === 'reports') {
            this.updateReports();
        }
    }

    // Modal functions with animations
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.style.display = 'flex';
        modal.classList.add('show');
        
        // Focus first input
        setTimeout(() => {
            const firstInput = modal.querySelector('input, select, textarea');
            if (firstInput) firstInput.focus();
        }, 300);
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.classList.remove('show');
        
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }

    closeActiveModal() {
        const activeModal = document.querySelector('.modal.show');
        if (activeModal) {
            this.hideModal(activeModal.id);
            this.resetForms();
        }
    }

    // Modal opening functions
    openAddBookModal() {
        this.editingBookId = null;
        document.getElementById('bookModalTitle').textContent = 'Add New Book';
        document.getElementById('bookSubmitBtn').textContent = 'Add Book';
        this.resetBookForm();
        this.showModal('addBookModal');
    }

    openAddMemberModal() {
        this.editingMemberId = null;
        document.getElementById('memberModalTitle').textContent = 'Add New Member';
        document.getElementById('memberSubmitBtn').textContent = 'Add Member';
        this.resetMemberForm();
        this.showModal('addMemberModal');
    }

    openIssueBookModal() {
        this.updateIssueBookOptions();
        this.resetIssueForm();
        this.showModal('issueBookModal');
    }

    openReturnBookModal() {
        this.updateReturnBookOptions();
        this.resetReturnForm();
        this.showModal('returnBookModal');
    }

    // Set default dates
    setDefaultDates() {
        const today = new Date().toISOString().split('T')[0];
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 14); // 2 weeks from today
        
        document.getElementById('issueDate').value = today;
        document.getElementById('dueDate').value = dueDate.toISOString().split('T')[0];
        document.getElementById('returnDate').value = today;
    }

    // Book management
    async handleBookSubmit(e) {
        e.preventDefault();
        
        const formData = this.getBookFormData();
        
        // Validation
        if (this.editingBookId === null && this.books.some(book => book.isbn === formData.isbn)) {
            this.showAlert('bookAlert', 'A book with this ISBN already exists!', 'error');
            return;
        }

        const bookData = {
            ...formData,
            status: 'Available',
            borrowCount: 0
        };

        try {
            if (this.editingBookId) {
                await this.updateBook(this.editingBookId, bookData);
                this.showAlert('bookAlert', 'Book updated successfully!', 'success');
            } else {
                await this.addBook(bookData);
                this.showAlert('bookAlert', 'Book added successfully!', 'success');
            }

            this.updateBooksTable();
            this.updateDashboard();
            this.updateIssueBookOptions();
            
            await this.delay(1500);
            this.hideModal('addBookModal');
            this.resetBookForm();
            
        } catch (error) {
            this.showAlert('bookAlert', 'Error saving book. Please try again.', 'error');
        }
    }

    getBookFormData() {
        return {
            isbn: document.getElementById('bookIsbn').value.trim(),
            title: document.getElementById('bookTitle').value.trim(),
            author: document.getElementById('bookAuthor').value.trim(),
            genre: document.getElementById('bookGenre').value,
            publisher: document.getElementById('bookPublisher').value.trim(),
            year: document.getElementById('bookYear').value ? parseInt(document.getElementById('bookYear').value) : null,
            description: document.getElementById('bookDescription').value.trim()
        };
    }

    async addBook(bookData) {
        bookData.id = this.nextBookId++;
        this.books.push(bookData);
        await this.animateNewItem('book');
    }

    async updateBook(id, bookData) {
        const bookIndex = this.books.findIndex(b => b.id === id);
        if (bookIndex !== -1) {
            this.books[bookIndex] = { ...this.books[bookIndex], ...bookData };
        }
    }

    editBook(id) {
        const book = this.books.find(b => b.id === id);
        if (!book) return;

        this.editingBookId = id;
        document.getElementById('bookModalTitle').textContent = 'Edit Book';
        document.getElementById('bookSubmitBtn').textContent = 'Update Book';
        
        this.populateBookForm(book);
        this.showModal('addBookModal');
    }

    populateBookForm(book) {
        document.getElementById('bookIsbn').value = book.isbn;
        document.getElementById('bookTitle').value = book.title;
        document.getElementById('bookAuthor').value = book.author;
        document.getElementById('bookGenre').value = book.genre;
        document.getElementById('bookPublisher').value = book.publisher || '';
        document.getElementById('bookYear').value = book.year || '';
        document.getElementById('bookDescription').value = book.description || '';
    }

    async deleteBook(id) {
        const result = await this.showConfirmDialog('Are you sure you want to delete this book?');
        if (!result) return;

        // Check if book is currently issued
        const isIssued = this.transactions.some(t => t.bookId === id && t.status === 'Issued');
        if (isIssued) {
            this.showToast('Cannot delete book that is currently issued to a member.', 'warning');
            return;
        }
        
        this.books = this.books.filter(b => b.id !== id);
        this.updateBooksTable();
        this.updateDashboard();
        this.updateIssueBookOptions();
        
        this.showToast('Book deleted successfully', 'success');
    }

    // Member management
    async handleMemberSubmit(e) {
        e.preventDefault();
        
        const formData = this.getMemberFormData();
        
        // Validation
        if (this.editingMemberId === null && this.members.some(member => member.email === formData.email)) {
            this.showAlert('memberAlert', 'A member with this email already exists!', 'error');
            return;
        }

        const memberData = {
            ...formData,
            booksIssued: 0,
            joinDate: new Date().toISOString().split('T')[0]
        };

        try {
            if (this.editingMemberId) {
                await this.updateMember(this.editingMemberId, memberData);
                this.showAlert('memberAlert', 'Member updated successfully!', 'success');
            } else {
                await this.addMember(memberData);
                this.showAlert('memberAlert', 'Member added successfully!', 'success');
            }

            this.updateMembersTable();
            this.updateDashboard();
            this.updateIssueBookOptions();
            
            await this.delay(1500);
            this.hideModal('addMemberModal');
            this.resetMemberForm();
            
        } catch (error) {
            this.showAlert('memberAlert', 'Error saving member. Please try again.', 'error');
        }
    }

    getMemberFormData() {
        return {
            name: document.getElementById('memberName').value.trim(),
            email: document.getElementById('memberEmail').value.trim(),
            phone: document.getElementById('memberPhone').value.trim(),
            type: document.getElementById('memberType').value,
            address: document.getElementById('memberAddress').value.trim()
        };
    }

    async addMember(memberData) {
        memberData.id = this.nextMemberId++;
        memberData.memberId = `LIB${String(memberData.id).padStart(4, '0')}`;
        this.members.push(memberData);
        await this.animateNewItem('member');
    }

    async updateMember(id, memberData) {
        const memberIndex = this.members.findIndex(m => m.id === id);
        if (memberIndex !== -1) {
            this.members[memberIndex] = { ...this.members[memberIndex], ...memberData };
        }
    }

    editMember(id) {
        const member = this.members.find(m => m.id === id);
        if (!member) return;

        this.editingMemberId = id;
        document.getElementById('memberModalTitle').textContent = 'Edit Member';
        document.getElementById('memberSubmitBtn').textContent = 'Update Member';
        
        this.populateMemberForm(member);
        this.showModal('addMemberModal');
    }

    populateMemberForm(member) {
        document.getElementById('memberName').value = member.name;
        document.getElementById('memberEmail').value = member.email;
        document.getElementById('memberPhone').value = member.phone;
        document.getElementById('memberType').value = member.type;
        document.getElementById('memberAddress').value = member.address || '';
    }

    async deleteMember(id) {
        const result = await this.showConfirmDialog('Are you sure you want to delete this member?');
        if (!result) return;

        // Check if member has active books
        const hasActiveBooks = this.transactions.some(t => t.memberId === id && t.status === 'Issued');
        if (hasActiveBooks) {
            this.showToast('Cannot delete member with active book transactions.', 'warning');
            return;
        }
        
        this.members = this.members.filter(m => m.id !== id);
        this.updateMembersTable();
        this.updateDashboard();
        this.updateIssueBookOptions();
        
        this.showToast('Member deleted successfully', 'success');
    }

    // Transaction management
    async handleIssueSubmit(e) {
        e.preventDefault();
        
        const memberId = parseInt(document.getElementById('issueMember').value);
        const bookId = parseInt(document.getElementById('issueBook').value);
        const issueDate = document.getElementById('issueDate').value;
        const dueDate = document.getElementById('dueDate').value;

        // Validation
        if (!memberId || !bookId || !issueDate || !dueDate) {
            this.showAlert('issueAlert', 'Please fill all required fields.', 'error');
            return;
        }

        const book = this.books.find(b => b.id === bookId);
        const member = this.members.find(m => m.id === memberId);

        if (book.status !== 'Available') {
            this.showAlert('issueAlert', 'This book is not available for borrowing.', 'error');
            return;
        }

        try {
            const transaction = {
                id: this.nextTransactionId++,
                transactionId: `TXN${String(this.nextTransactionId - 1).padStart(6, '0')}`,
                memberId: memberId,
                bookId: bookId,
                issueDate: issueDate,
                dueDate: dueDate,
                returnDate: null,
                status: 'Issued',
                fine: 0,
                notes: ''
            };

            this.transactions.push(transaction);
            
            // Update book status
            book.status = 'Borrowed';
            book.borrowCount = (book.borrowCount || 0) + 1;
            
            // Update member books issued count
            member.booksIssued++;

            this.showAlert('issueAlert', 'Book issued successfully!', 'success');
            
            this.updateAllTables();
            this.updateDashboard();
            this.updateIssueBookOptions();
            this.updateReturnBookOptions();
            
            await this.delay(1500);
            this.hideModal('issueBookModal');
            this.resetIssueForm();
            
        } catch (error) {
            this.showAlert('issueAlert', 'Error issuing book. Please try again.', 'error');
        }
    }

    async handleReturnSubmit(e) {
        e.preventDefault();
        
        const transactionId = parseInt(document.getElementById('returnTransaction').value);
        const returnDate = document.getElementById('returnDate').value;
        const fine = parseFloat(document.getElementById('fine').value) || 0;
        const notes = document.getElementById('notes').value.trim();

        if (!transactionId || !returnDate) {
            this.showAlert('returnAlert', 'Please fill all required fields.', 'error');
            return;
        }

        try {
            const transaction = this.transactions.find(t => t.id === transactionId);
            const book = this.books.find(b => b.id === transaction.bookId);
            const member = this.members.find(m => m.id === transaction.memberId);

            // Update transaction
            transaction.returnDate = returnDate;
            transaction.status = 'Returned';
            transaction.fine = fine;
            transaction.notes = notes;

            // Update book status
            book.status = 'Available';
            
            // Update member books issued count
            member.booksIssued--;

            this.showAlert('returnAlert', 'Book returned successfully!', 'success');
            
            this.updateAllTables();
            this.updateDashboard();
            this.updateReturnBookOptions();
            
            await this.delay(1500);
            this.hideModal('returnBookModal');
            this.resetReturnForm();
            
        } catch (error) {
            this.showAlert('returnAlert', 'Error returning book. Please try again.', 'error');
        }
    }

    // Table updates
    updateBooksTable() {
        const tbody = document.getElementById('booksTable');
        if (!tbody) return;

        if (this.books.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="no-data">No books added yet</td></tr>';
            return;
        }

        tbody.innerHTML = this.books.map(book => `
            <tr>
                <td>${book.isbn}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.genre}</td>
                <td><span class="status-badge status-${book.status.toLowerCase().replace(' ', '-')}">${book.status}</span></td>
                <td>
                    <button class="btn btn-primary" onclick="library.editBook(${book.id})" style="margin-right: 8px; padding: 6px 12px; font-size: 0.75rem;">Edit</button>
                    <button class="btn btn-danger" onclick="library.deleteBook(${book.id})" style="padding: 6px 12px; font-size: 0.75rem;">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    updateMembersTable() {
        const tbody = document.getElementById('membersTable');
        if (!tbody) return;

        if (this.members.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="no-data">No members added yet</td></tr>';
            return;
        }

        tbody.innerHTML = this.members.map(member => `
            <tr>
                <td>${member.memberId}</td>
                <td>${member.name}</td>
                <td>${member.email}</td>
                <td>${member.phone}</td>
                <td>${member.booksIssued || 0}</td>
                <td>
                    <button class="btn btn-primary" onclick="library.editMember(${member.id})" style="margin-right: 8px; padding: 6px 12px; font-size: 0.75rem;">Edit</button>
                    <button class="btn btn-danger" onclick="library.deleteMember(${member.id})" style="padding: 6px 12px; font-size: 0.75rem;">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    updateTransactionsTable() {
        const tbody = document.getElementById('transactionsTable');
        if (!tbody) return;

        if (this.transactions.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" class="no-data">No transactions yet</td></tr>';
            return;
        }

        tbody.innerHTML = this.transactions.map(transaction => {
            const book = this.books.find(b => b.id === transaction.bookId);
            const member = this.members.find(m => m.id === transaction.memberId);
            
            return `
                <tr>
                    <td>${transaction.transactionId}</td>
                    <td>${member ? member.name : 'Unknown'}</td>
                    <td>${book ? book.title : 'Unknown'}</td>
                    <td>${transaction.issueDate}</td>
                    <td>${transaction.dueDate}</td>
                    <td>${transaction.returnDate || '-'}</td>
                    <td><span class="status-badge status-${transaction.status.toLowerCase()}">${transaction.status}</span></td>
                    <td>₹${transaction.fine || 0}</td>
                </tr>
            `;
        }).join('');
    }

    updateRecentTransactions() {
        const tbody = document.getElementById('recentTransactions');
        if (!tbody) return;

        const recentTransactions = this.transactions
            .slice(-5)
            .reverse();

        if (recentTransactions.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="no-data">No recent transactions</td></tr>';
            return;
        }

        tbody.innerHTML = recentTransactions.map(transaction => {
            const book = this.books.find(b => b.id === transaction.bookId);
            const member = this.members.find(m => m.id === transaction.memberId);
            
            return `
                <tr>
                    <td>${transaction.issueDate}</td>
                    <td>${member ? member.name : 'Unknown'}</td>
                    <td>${book ? book.title : 'Unknown'}</td>
                    <td>${transaction.status === 'Issued' ? 'Issued' : 'Returned'}</td>
                    <td><span class="status-badge status-${transaction.status.toLowerCase()}">${transaction.status}</span></td>
                </tr>
            `;
        }).join('');
    }

    updateAllTables() {
        this.updateBooksTable();
        this.updateMembersTable();
        this.updateTransactionsTable();
        this.updateRecentTransactions();
    }

    // Dashboard updates
    updateDashboard() {
        document.getElementById('totalBooks').textContent = this.books.length;
        document.getElementById('totalMembers').textContent = this.members.length;
        
        const booksIssued = this.transactions.filter(t => t.status === 'Issued').length;
        document.getElementById('booksIssued').textContent = booksIssued;
        
        const overdueBooks = this.getOverdueTransactions().length;
        document.getElementById('overdueBooks').textContent = overdueBooks;
        
        this.updateRecentTransactions();
    }

    getOverdueTransactions() {
        const today = new Date();
        return this.transactions.filter(t => {
            if (t.status !== 'Issued') return false;
            const dueDate = new Date(t.dueDate);
            return dueDate < today;
        });
    }

    // Reports
    updateReports() {
        this.updateUtilizationRate();
        this.updateAverageBooksPerMember();
        this.updateOnTimeReturnRate();
        this.updateFinesCollected();
        this.updatePopularBooks();
    }

    updateUtilizationRate() {
        const totalBooks = this.books.length;
        const borrowedBooks = this.books.filter(b => b.status === 'Borrowed').length;
        const rate = totalBooks > 0 ? Math.round((borrowedBooks / totalBooks) * 100) : 0;
        document.getElementById('utilizationRate').textContent = `${rate}%`;
    }

    updateAverageBooksPerMember() {
        const totalMembers = this.members.length;
        const totalIssued = this.transactions.filter(t => t.status === 'Issued').length;
        const avg = totalMembers > 0 ? (totalIssued / totalMembers).toFixed(1) : 0;
        document.getElementById('avgBooksPerMember').textContent = avg;
    }

    updateOnTimeReturnRate() {
        const returnedTransactions = this.transactions.filter(t => t.status === 'Returned');
        if (returnedTransactions.length === 0) {
            document.getElementById('onTimeReturnRate').textContent = '100%';
            return;
        }
        
        const onTimeReturns = returnedTransactions.filter(t => {
            const returnDate = new Date(t.returnDate);
            const dueDate = new Date(t.dueDate);
            return returnDate <= dueDate;
        }).length;
        
        const rate = Math.round((onTimeReturns / returnedTransactions.length) * 100);
        document.getElementById('onTimeReturnRate').textContent = `${rate}%`;
    }

    updateFinesCollected() {
        const totalFines = this.transactions.reduce((sum, t) => sum + (t.fine || 0), 0);
        document.getElementById('finesCollected').textContent = `₹${totalFines}`;
    }

    updatePopularBooks() {
        const tbody = document.getElementById('popularBooksTable');
        if (!tbody) return;

        const bookStats = this.books
            .filter(book => book.borrowCount > 0)
            .sort((a, b) => b.borrowCount - a.borrowCount)
            .slice(0, 10);

        if (bookStats.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" class="no-data">No borrowing data available</td></tr>';
            return;
        }

        tbody.innerHTML = bookStats.map((book, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.borrowCount}</td>
            </tr>
        `).join('');
    }

    // Option updates
    updateIssueBookOptions() {
        const memberSelect = document.getElementById('issueMember');
        const bookSelect = document.getElementById('issueBook');
        
        if (memberSelect) {
            memberSelect.innerHTML = '<option value="">Select Member</option>' +
                this.members.map(member => `<option value="${member.id}">${member.name} (${member.memberId})</option>`).join('');
        }
        
        if (bookSelect) {
            const availableBooks = this.books.filter(book => book.status === 'Available');
            bookSelect.innerHTML = '<option value="">Select Book</option>' +
                availableBooks.map(book => `<option value="${book.id}">${book.title} - ${book.author}</option>`).join('');
        }
    }

    updateReturnBookOptions() {
        const transactionSelect = document.getElementById('returnTransaction');
        if (!transactionSelect) return;

        const activeTransactions = this.transactions.filter(t => t.status === 'Issued');
        
        transactionSelect.innerHTML = '<option value="">Select Active Transaction</option>' +
            activeTransactions.map(transaction => {
                const book = this.books.find(b => b.id === transaction.bookId);
                const member = this.members.find(m => m.id === transaction.memberId);
                return `<option value="${transaction.id}">${book ? book.title : 'Unknown'} - ${member ? member.name : 'Unknown'}</option>`;
            }).join('');
    }

    // Search and filter functions
    filterBooks(searchTerm) {
        const tbody = document.getElementById('booksTable');
        if (!tbody) return;

        const filteredBooks = this.books.filter(book => 
            book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.isbn.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (filteredBooks.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="no-data">No books found matching your search</td></tr>';
            return;
        }

        tbody.innerHTML = filteredBooks.map(book => `
            <tr>
                <td>${book.isbn}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.genre}</td>
                <td><span class="status-badge status-${book.status.toLowerCase().replace(' ', '-')}">${book.status}</span></td>
                <td>
                    <button class="btn btn-primary" onclick="library.editBook(${book.id})" style="margin-right: 8px; padding: 6px 12px; font-size: 0.75rem;">Edit</button>
                    <button class="btn btn-danger" onclick="library.deleteBook(${book.id})" style="padding: 6px 12px; font-size: 0.75rem;">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    filterBooksByGenre(genre) {
        const tbody = document.getElementById('booksTable');
        if (!tbody) return;

        const filteredBooks = genre ? this.books.filter(book => book.genre === genre) : this.books;

        if (filteredBooks.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="no-data">No books found in this genre</td></tr>';
            return;
        }

        tbody.innerHTML = filteredBooks.map(book => `
            <tr>
                <td>${book.isbn}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.genre}</td>
                <td><span class="status-badge status-${book.status.toLowerCase().replace(' ', '-')}">${book.status}</span></td>
                <td>
                    <button class="btn btn-primary" onclick="library.editBook(${book.id})" style="margin-right: 8px; padding: 6px 12px; font-size: 0.75rem;">Edit</button>
                    <button class="btn btn-danger" onclick="library.deleteBook(${book.id})" style="padding: 6px 12px; font-size: 0.75rem;">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    filterMembers(searchTerm) {
        const tbody = document.getElementById('membersTable');
        if (!tbody) return;

        const filteredMembers = this.members.filter(member => 
            member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            member.memberId.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (filteredMembers.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="no-data">No members found matching your search</td></tr>';
            return;
        }

        tbody.innerHTML = filteredMembers.map(member => `
            <tr>
                <td>${member.memberId}</td>
                <td>${member.name}</td>
                <td>${member.email}</td>
                <td>${member.phone}</td>
                <td>${member.booksIssued || 0}</td>
                <td>
                    <button class="btn btn-primary" onclick="library.editMember(${member.id})" style="margin-right: 8px; padding: 6px 12px; font-size: 0.75rem;">Edit</button>
                    <button class="btn btn-danger" onclick="library.deleteMember(${member.id})" style="padding: 6px 12px; font-size: 0.75rem;">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    // Form reset functions
    resetForms() {
        this.resetBookForm();
        this.resetMemberForm();
        this.resetIssueForm();
        this.resetReturnForm();
        this.clearAlerts();
    }

    resetBookForm() {
        document.getElementById('addBookForm').reset();
        this.editingBookId = null;
    }

    resetMemberForm() {
        document.getElementById('addMemberForm').reset();
        this.editingMemberId = null;
    }

    resetIssueForm() {
        document.getElementById('issueBookForm').reset();
        this.setDefaultDates();
    }

    resetReturnForm() {
        document.getElementById('returnBookForm').reset();
        document.getElementById('returnDate').value = new Date().toISOString().split('T')[0];
    }

    // Alert and notification functions
    showAlert(containerId, message, type) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const alertClass = type === 'success' ? 'alert-success' : 'alert-error';
        container.innerHTML = `<div class="alert ${alertClass}">${message}</div>`;
        
        // Auto-hide success alerts
        if (type === 'success') {
            setTimeout(() => {
                container.innerHTML = '';
            }, 3000);
        }
    }

    clearAlerts() {
        const alertContainers = ['bookAlert', 'memberAlert', 'issueAlert', 'returnAlert'];
        alertContainers.forEach(id => {
            const container = document.getElementById(id);
            if (container) container.innerHTML = '';
        });
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
            z-index: 10000;
            font-weight: 500;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    showConfirmDialog(message) {
        return new Promise((resolve) => {
            const result = confirm(message);
            resolve(result);
        });
    }

    // Animation helper
    async animateNewItem(type) {
        // Add some visual feedback for new items
        await this.delay(100);
    }

    // Sample data for demonstration
    addSampleData() {
        // Sample books
        const sampleBooks = [
             {
                id: this.nextBookId++,
                isbn: '978-0-321356-143',
                title: 'LOVE BIRDS ',
                author: 'MohanIcon',
                genre: 'Romance',
                publisher: 'M AJay & Co',
                year: 2023,
                description: 'A romantic novel set in the backdrop of a college campus',
                status: 'Available',
                borrowCount: 20
            },
            {
                id: this.nextBookId++,
                isbn: '978-0-123456-47-2',
                title: 'The Great Gatsby',
                author: 'F. Scott Fitzgerald',
                genre: 'Fiction',
                publisher: 'Mj publishing',
                year: 1925,
                description: 'A classic American novel set in the Jazz Age',
                status: 'Available',
                borrowCount: 5
            },
            {
                id: this.nextBookId++,
                isbn: '978-0-321356-68-5',
                title: 'To Kill a Mockingbird',
                author: 'Harper Lee',
                genre: 'Fiction',
                publisher: 'J.B. Lippincott & Co.',
                year: 1960,
                description: 'A gripping tale of racial injustice and childhood innocence',
                status: 'Available',
                borrowCount: 8
            },
            {
                id: this.nextBookId++,
                isbn: '978-0-452284-23-4',
                title: '1984',
                author: 'George Orwell',
                genre: 'Science',
                publisher: 'Secker & Warburg',
                year: 1949,
                description: 'A dystopian social science fiction novel',
                status: 'Borrowed',
                borrowCount: 12
            },
            {
                id: this.nextBookId++,
                isbn: '978-0-618640-15-7',
                title: 'The Lord of the Rings',
                author: 'J.R.R. Tolkien',
                genre: 'Fantasy',
                publisher: 'George Allen & Unwin',
                year: 1954,
                description: 'An epic high fantasy novel',
                status: 'Available',
                borrowCount: 3
            },
            {
                id: this.nextBookId++,
                isbn: '978-0-545010-22-1',
                title: 'Harry Potter and the Sorcerer\'s Stone',
                author: 'J.K. Rowling',
                genre: 'Fantasy',
                publisher: 'Bloomsbury',
                year: 1997,
                description: 'The first book in the Harry Potter series',
                status: 'Available',
                borrowCount: 15
            }
        ];

        // Sample members
        const sampleMembers = [
            {
                id: this.nextMemberId++,
                memberId: `LIB${String(this.nextMemberId - 1).padStart(4, '0')}`,
                name: 'Mohan Icon',
                email: 'mohanicon2@email.com',
                phone: '+91-6300761837',
                type: 'Student',
                address: 'NLG, Mulakalachervuvu',
                booksIssued: 1,
                joinDate: '2024-01-15'
            },
            {
                id: this.nextMemberId++,
                memberId: `LIB${String(this.nextMemberId - 1).padStart(4, '0')}`,
                name: 'Ajay Kumar',
                email: 'ajay.kumar@email.com',
                phone: '+91-9876543211',
                type: 'Faculty',
                address: 'sangam, Madanaplle',
                booksIssued: 1,
                joinDate: '2024-02-01'
            },
            {
                id: this.nextMemberId++,
                memberId: `LIB${String(this.nextMemberId - 1).padStart(4, '0')}`,
                name: 'Abeed j',
                email: 'abeedj@email.com',
                phone: '+91-9876543212',
                type: 'Public',
                address: 'NLP, Kuppam',
                booksIssued: 2,
                joinDate: '2024-01-20'
            },
            {
                id: this.nextMemberId++,
                memberId: `LIB${String(this.nextMemberId - 1).padStart(4, '0')}`,
                name: 'Prabhu',
                email: 'prabhu@email.com',
                phone: '+91-9876543213',
                type: 'Student',
                address: 'ACM, Madanapalle',
                booksIssued: 1,
                joinDate: '2024-02-10'
            }
        ];

        // Sample transactions
        const sampleTransactions = [
            {
                id: this.nextTransactionId++,
                transactionId: `TXN${String(this.nextTransactionId - 1).padStart(6, '0')}`,
                memberId: 1,
                bookId: 3, // 1984 - currently borrowed
                issueDate: '2024-08-01',
                dueDate: '2024-08-15',
                returnDate: null,
                status: 'Issued',
                fine: 0,
                notes: ''
            },
            {
                id: this.nextTransactionId++,
                transactionId: `TXN${String(this.nextTransactionId - 1).padStart(6, '0')}`,
                memberId: 2,
                bookId: 1, // The Great Gatsby - returned
                issueDate: '2024-07-15',
                dueDate: '2024-07-29',
                returnDate: '2024-07-28',
                status: 'Returned',
                fine: 0,
                notes: 'Book in good condition'
            },
            {
                id: this.nextTransactionId++,
                transactionId: `TXN${String(this.nextTransactionId - 1).padStart(6, '0')}`,
                memberId: 3,
                bookId: 2, // To Kill a Mockingbird - returned with fine
                issueDate: '2024-07-01',
                dueDate: '2024-07-15',
                returnDate: '2024-07-20',
                status: 'Returned',
                fine: 25,
                notes: 'Returned 5 days late'
            },
            {
                id: this.nextTransactionId++,
                transactionId: `TXN${String(this.nextTransactionId - 1).padStart(6, '0')}`,
                memberId: 4,
                bookId: 5, // Harry Potter - returned
                issueDate: '2024-07-20',
                dueDate: '2024-08-03',
                returnDate: '2024-08-01',
                status: 'Returned',
                fine: 0,
                notes: 'Perfect condition'
            }
        ];

        this.books = sampleBooks;
        this.members = sampleMembers;
        this.transactions = sampleTransactions;
    }

    // Global refresh function
    updateDashboard() {
        document.getElementById('totalBooks').textContent = this.books.length;
        document.getElementById('totalMembers').textContent = this.members.length;
        
        const booksIssued = this.transactions.filter(t => t.status === 'Issued').length;
        document.getElementById('booksIssued').textContent = booksIssued;
        
        const overdueBooks = this.getOverdueTransactions().length;
        document.getElementById('overdueBooks').textContent = overdueBooks;
        
        this.updateRecentTransactions();
    }
}

// Global refresh function for dashboard
function updateDashboard() {
    if (window.library) {
        window.library.updateDashboard();
        window.library.showToast('Dashboard refreshed!', 'success');
    }
}

// Additional CSS for toast animations
const additionalStyles = `
@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(100px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes slideOutRight {
    from {
        opacity: 1;
        transform: translateX(0);
    }
    to {
        opacity: 0;
        transform: translateX(100px);
    }
}
`;

// Add the additional styles to the document
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Initialize the library management system
const library = new LibraryManager();
window.library = library;