import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { createMessage, getMessages, removeMessage } from '../../api/messagesApi';

export const submitMessage = createAsyncThunk(
    'messages/submit',
    async (data) => await createMessage(data)
);

export const fetchMessages = createAsyncThunk(
    'messages/fetch',
    async () => await getMessages()
);

export const deleteMessage = createAsyncThunk(
    'messages/delete',
    async (id) => { await removeMessage(id); return id; }
);

const initialState = {
  items: [],
  status: 'idle',      
  submitState: 'idle', 
  error: null,
};

const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    resetSubmit(state) { state.submitState = 'idle'; state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      // fetch (admin) 
      .addCase(fetchMessages.pending,   (s) => { s.status = 'loading'; })
      .addCase(fetchMessages.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchMessages.rejected,  (s, a) => { s.status = 'failed'; s.error = a.error.message; })

      // submit (public) 
      .addCase(submitMessage.pending,   (s) => { s.submitState = 'loading'; s.error = null; })
      .addCase(submitMessage.fulfilled, (s) => { s.submitState = 'succeeded'; })
      .addCase(submitMessage.rejected,  (s, a) => { s.submitState = 'failed'; s.error = a.error.message; })

      // delete 
      .addCase(deleteMessage.fulfilled, (s, a) => {
        s.items = s.items.filter(m => m.id !== a.payload);
      });
  },
});

export const { resetSubmit } = messagesSlice.actions;
export default messagesSlice.reducer;
