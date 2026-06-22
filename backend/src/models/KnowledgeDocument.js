import mongoose from 'mongoose';

const knowledgeDocumentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    startupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Startup',
      default: null,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    fileType: {
      type: String,
      enum: ['pdf', 'docx', 'pptx', 'txt'],
      required: true,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    fileSize: {
      type: Number,
      default: 0,
    },
    content: {
      type: String,
      default: '',
    },
    chunks: [
      {
        chunkId: String,
        text: String,
        embedding: [Number],
      },
    ],
    vectorStoreId: {
      type: String,
      default: null,
    },
    metadata: mongoose.Schema.Types.Mixed,
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
    tags: [String],
    isProcessed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const KnowledgeDocument = mongoose.model('KnowledgeDocument', knowledgeDocumentSchema);

export default KnowledgeDocument;
