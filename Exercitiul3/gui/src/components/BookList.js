import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { Dialog } from 'primereact/dialog'
import { InputText } from 'primereact/inputtext'
import { FilterMatchMode } from 'primereact/api'

import { getBooks, addBook, saveBook, deleteBook } from '../actions'

const bookSelector = state => state.book.bookList
const bookCountSelector = state => state.book.totalRecords

function BookList() {
  const dispatch = useDispatch()
  const books = useSelector(bookSelector)
  const totalRecords = useSelector(bookCountSelector)

  const [isDialogShown, setIsDialogShown] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [pageCount, setPageCount] = useState('')
  const [isNewRecord, setIsNewRecord] = useState(true)
  const [selectedBook, setSelectedBook] = useState(null)

  const [page, setPage] = useState(0)
  const [rows, setRows] = useState(2)
  const [sortField, setSortField] = useState('')
  const [sortOrder, setSortOrder] = useState('')

  const [titleFilter, setTitleFilter] = useState('')

  const fetchBooks = (page = 0, pageSize = rows, filter = titleFilter, sortF = sortField, sortO = sortOrder) => {
    const filterString = filter ? `title=${filter}` : ''
    dispatch(getBooks(filterString, page, pageSize, sortF, sortO))
  }

  useEffect(() => {
    fetchBooks(page, rows)
  }, [page, rows, sortField, sortOrder, titleFilter])

  const handleAddClick = () => {
    setIsDialogShown(true)
    setIsNewRecord(true)
    setTitle('')
    setContent('')
    setPageCount('')
  }

  const hideDialog = () => setIsDialogShown(false)

  const handleSaveClick = () => {
    const bookData = { title, content, pageCount: Number(pageCount) }
    if (isNewRecord) {
      dispatch(addBook(bookData, `title=${titleFilter}`, page, rows, sortField, sortOrder))
    } else {
      dispatch(saveBook(selectedBook, bookData, `title=${titleFilter}`, page, rows, sortField, sortOrder))
    }
    setIsDialogShown(false)
  }

  const editBook = (rowData) => {
    setSelectedBook(rowData.id)
    setTitle(rowData.title)
    setContent(rowData.content)
    setPageCount(rowData.pageCount)
    setIsDialogShown(true)
    setIsNewRecord(false)
  }

  const handleDeleteBook = (rowData) => {
    dispatch(deleteBook(rowData.id, `title=${titleFilter}`, page, rows, sortField, sortOrder))
  }

  const deleteEditColumn = (rowData) => (
    <>
      <Button label="Edit" icon="pi pi-pencil" onClick={() => editBook(rowData)} className="p-button-sm p-mr-2" />
      <Button label="Delete" icon="pi pi-times" className="p-button-danger p-button-sm" onClick={() => handleDeleteBook(rowData)} />
    </>
  )

  const handlePageChange = (evt) => {
    setPage(evt.page)
    setRows(evt.rows)
  }

  const handleSort = (evt) => {
    setSortField(evt.sortField)
    setSortOrder(evt.sortOrder === 1 ? 'ASC' : 'DESC')
  }

  return (
    <div className="p-m-4">
      <DataTable
        value={books}
        paginator
        lazy
        rows={rows}
        first={page * rows}
        totalRecords={totalRecords}
        onPage={handlePageChange}
        sortField={sortField}
        sortOrder={sortOrder === 'ASC' ? 1 : -1}
        onSort={handleSort}
        footer={
          <Button label="Add" icon="pi pi-plus" onClick={handleAddClick} />
        }
      >
        <Column 
          field="title" 
          header="Title" 
          sortable 
          filter 
          filterPlaceholder="Filter by title" 
          filterValue={titleFilter} 
          onFilter={(e) => setTitleFilter(e.value)} 
        />
        <Column field="content" header="Content" sortable />
        <Column field="pageCount" header="Page Count" sortable />
        <Column body={deleteEditColumn} header="Actions" />
      </DataTable>

      <Dialog header="Book" visible={isDialogShown} onHide={hideDialog} modal>
        <div className="p-field">
          <label>Title</label>
          <InputText value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="p-field">
          <label>Content</label>
          <InputText value={content} onChange={(e) => setContent(e.target.value)} />
        </div>
        <div className="p-field">
          <label>Page Count</label>
          <InputText value={pageCount} onChange={(e) => setPageCount(e.target.value)} />
        </div>
        <div className="p-mt-2">
          <Button label="Save" icon="pi pi-save" onClick={handleSaveClick} />
        </div>
      </Dialog>
    </div>
  )
}

export default BookList
