import React, { useState } from 'react';
import { sampleItems } from './data';
import Header from './components/Header';
import NavBar from './components/NavBar';
import Board from './pages/Board';
import LogItem from './pages/LogItem';
import Checklist from './pages/Checklist';

export default function App() {
  // Which page is showing. We switch pages with state instead of React Router.
  const [page, setPage] = useState('Rooms board');

  // All the items. App keeps them because all three pages need them (lifting state up).
  const [items, setItems] = useState(sampleItems);

  // A short feedback message shown at the top of the page.
  const [message, setMessage] = useState('');

  function handleChangePage(newPage) {
    setMessage('');
    setPage(newPage);
  }

  function handleAddItem(newItem) {
    // Make a new array with the new item in front. Never push into state directly.
    setItems((prevItems) => [newItem, ...prevItems]);
    setPage('Rooms board');
    setMessage('Added "' + newItem.title + '" to the board.');
  }

  function handleUpdateStatus(id, newStatus) {
    // map() gives a new array. Only the item with the matching id gets the new status.
    setItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
    setMessage('Item updated to ' + newStatus + '.');
  }

  function handleDeleteItem(id) {
    // filter() keeps every item except the one with this id.
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
    setMessage('Item deleted.');
  }

  function handleEditItem(updatedItem) {
    // Swap in the edited item. All other items stay the same.
    setItems((prevItems) =>
      prevItems.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
    setMessage('Saved changes to "' + updatedItem.title + '".');
  }

  return (
    <>
      <Header />
      <NavBar currentPage={page} onChangePage={handleChangePage} />

      <main>
        {message !== '' && <p className="message">{message}</p>}

        {page === 'Rooms board' && (
          <Board
            items={items}
            onUpdateStatus={handleUpdateStatus}
            onDeleteItem={handleDeleteItem}
            onEditItem={handleEditItem}
          />
        )}
        {page === 'Log item' && <LogItem onAddItem={handleAddItem} />}
        {page === 'Handover checklist' && (
          <Checklist items={items} onUpdateStatus={handleUpdateStatus} />
        )}
      </main>
    </>
  );
}