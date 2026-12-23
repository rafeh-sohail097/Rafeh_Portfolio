export const skills = [
  { title: 'Programming', items: ['Python', 'C++', 'SQL', 'HTML', 'CSS', 'JavaScript'] },
  { title: 'AI & machine learning', items: ['Artificial Intelligence', 'Machine Learning', 'Artificial Neural Networks', 'Computer Vision', 'YOLO', 'OpenCV', 'RAG', 'FAISS'] },
  { title: 'Development', items: ['Flask', 'FastAPI', 'Node.js', 'PySide6', 'Qt', 'Desktop Applications'] },
  { title: 'Data & tools', items: ['SQLite', 'MySQL', 'Git', 'GitHub', 'VS Code', 'Jupyter Notebook'] },
  { title: 'Foundations', items: ['Object-Oriented Programming', 'Database Management', 'Problem-Solving', 'Customer Service'] },
];

export const projects = [
  { number: '01', name: 'GridLock AI', type: 'COMPUTER VISION', description: 'A traffic analysis application that uses YOLO and OpenCV to analyze live video, monitor vehicles, and turn observations into structured records.', details: ['Live video-feed analysis', 'Vehicle detection and traffic monitoring', 'Excel reports and structured violation records'], stack: ['Python', 'YOLO', 'OpenCV'], featured: true },
  { number: '02', name: 'Inventory Management & Billing', type: 'DESKTOP SOFTWARE · REAL BUSINESS', description: 'An offline desktop system built and deployed for a hardware and electrical store, connecting inventory, purchasing, sales, and customer account workflows.', details: ['Product, category, and stock management', 'Purchases, suppliers, payables, and expenses', 'Point of sale, invoices, returns, and warranty management'], stack: ['Python', 'PySide6', 'Flask', 'SQLite'], featured: true },
  { number: '03', name: 'Moneypex Support Chatbot', type: 'RETRIEVAL-AUGMENTED GENERATION', description: 'A document-based support chatbot that retrieves relevant knowledge and supplies it as context for generated answers.', details: ['Semantic document retrieval', 'FAISS vector search', 'Groq API or local inference path'], stack: ['Python', 'RAG', 'FAISS', 'FastAPI'] },
  { number: '04', name: 'Secure Chat Application', type: 'SECURE COMMUNICATION CONCEPTS', description: 'A chat application used to demonstrate encryption, hashing, and a man-in-the-middle attack simulation.', details: ['RSA encryption demonstration', 'Message encryption and hashing', 'MITM simulation to examine security'], stack: ['RSA', 'Encryption', 'Hashing'] },
];
