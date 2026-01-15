
import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { Dialog } from 'primereact/dialog'
import { InputText } from 'primereact/inputtext'

import { getBooks, addBook, saveBook, deleteBook } from '../actions'

const bookSelector = state => state.book.bookList

function BookList () {
  const [isDialogShown, setIsDialogShown] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isNewRecord, setIsNewRecord] = useState(true)
  const [selectedBook, setSelectedBook] = useState(null)
    const [titleFilter, setTitleFilter] = useState('')
    const [first, setFirst] = useState(0)
    const [rows, setRows] = useState(2)
    const [booksData, setBooksData] = useState([])
    const [totalRecords, setTotalRecords] = useState(0)

  const books = useSelector(state => state.book.bookList)

  const dispatch = useDispatch()

    const titleFilterTemplate = (
        <InputText
            value={titleFilter}
            onChange={(e) => {
                setTitleFilter(e.target.value)
                fetchBooks(0, rows) 
            }}
            placeholder="Search by title"
        />
    )

    useEffect(() => {
        fetchBooks(0, rows)
    }, [])

    const fetchBooks = (page, pageSize) => {
        const filterString = titleFilter ? `title=${titleFilter}` : ''
        dispatch(getBooks(filterString, page, pageSize))
            .then(res => {
                if (res && res.payload) {
                    setBooksData(res.payload.records)
                    setTotalRecords(res.payload.count)
                }
            })
    }

  const handleAddClick = (evt) => {
    setIsDialogShown(true)
    setIsNewRecord(true)
    setTitle('')
    setContent('')
  }

  const hideDialog = () => {
    setIsDialogShown(false)
  }

  const handleSaveClick = () => {
    if (isNewRecord) {
      dispatch(addBook({ title, content }))
    } else {
      dispatch(saveBook(selectedBook, { title, content }))
    }
    setIsDialogShown(false)
    setSelectedBook(null)
    setTitle('')
    setContent('')
  }

  const editBook = (rowData) => {
    setSelectedBook(rowData.id)
    setTitle(rowData.title)
    setContent(rowData.content)
    setIsDialogShown(true)
    setIsNewRecord(false)
  }

  const tableFooter = (
    <div>
      <Button label='Add' icon='pi pi-plus' onClick={handleAddClick} />
    </div>
  )

  const dialogFooter = (
    <div>
      <Button label='Save' icon='pi pi-save' onClick={handleSaveClick} />
    </div>
  )

  const opsColumn = (rowData) => {
    return (
      <>
        <Button label='Edit' icon='pi pi-pencil' onClick={() => editBook(rowData)} />
      </>
    )
  }

  return (
    <div>
          <DataTable
              value={books}         
              paginator
              first={first}
              rows={rows}
              totalRecords={totalRecords}
              lazy
              onPage={(e) => {
                  setFirst(e.first)
                  setRows(e.rows)
                  const pageNumber = e.first / e.rows
                  fetchBooks(pageNumber, e.rows)
              }}
          >
              <Column header='Title' field='title' filter filterElement={titleFilterTemplate} />
              <Column header='Content' field='content' />
              <Column body={opsColumn} />
          </DataTable>
      <Dialog header='A book' visible={isDialogShown} onHide={hideDialog} footer={dialogFooter}>
        <div>
          <InputText placeholder='title' onChange={(evt) => setTitle(evt.target.value)} value={title} />
        </div>
        <div>
          <InputText placeholder='content' onChange={(evt) => setContent(evt.target.value)} value={content} />
        </div>
      </Dialog>
    </div>
  )
}

export default BookList
