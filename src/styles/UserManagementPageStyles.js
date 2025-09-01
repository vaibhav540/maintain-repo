const SIDEBAR_BG = "#FFEFEF"; // keep same as Sidebar

const styles = {
  container: {
    p: 0,
    pt: 0,
  },
  header: {
    mb: 3,
    fontWeight: "bold",
    color: '#ee2326',
    fontSize: '28px',
  },
  tabs: {
    mb: 3,
    '& .MuiTab-root': {
      color: '#666',
      fontWeight: 500,
      textTransform: 'none',
      fontSize: '16px',
      minHeight: '48px',
    },
    '& .Mui-selected': {
      color: '#ee2326',
      fontWeight: 600,
    },
    '& .MuiTabs-indicator': {
      backgroundColor: '#ee2326',
      height: '3px',
    },
  },
  // Make primary action buttons match the "Back to Query" pill look (transparent bg + subtle border)
  addButton: {
		mb: 3,
		backgroundColor: 'transparent',
		color: '#333',
		fontWeight: 600,
		textTransform: 'none',
		fontSize: '14px',
		border: '1px solid #E3E3E3',
		borderRadius: '24px',
		padding: '8px 18px',
		boxShadow: 'none',
		'&:hover': {
			backgroundColor: '#f5f5f5',
			borderColor: '#e0e0e0',
			color: '#ee2326'
		},
  },

  // Danger-styled button but without filled background (red border + text)
  dangerButton: {
		backgroundColor: 'transparent',
		color: '#ee2326',
		fontWeight: 600,
		textTransform: 'none',
		fontSize: '14px',
		border: '1px solid #ee2326',
		borderRadius: '20px',
		padding: '8px 18px',
		'&:hover': {
			backgroundColor: 'rgba(238,34,38,0.06)',
		},
  },

  // Slightly stronger danger variant for Super Admin (thicker border for emphasis)
  dangerButtonSuper: {
    backgroundColor: 'transparent',
    color: '#C62828',
    fontWeight: 700,
    textTransform: 'none',
    fontSize: '14px',
    border: '2px solid #C62828',
    borderRadius: '20px',
    padding: '8px 20px',
    '&:hover': {
      backgroundColor: 'rgba(198,40,40,0.06)',
    },
  },

  tableContainer: {
    mt: 2,
  },
  // Show ~4 rows with internal scroll in table area
  tableContainerScrollable: {
    mt: 2,
    maxHeight: 55 + 60 * 4, // header + 4 rows (approx)
    overflowY: 'auto',
    '& .MuiTableHead-root .MuiTableCell-root': {
      backgroundColor: '#f5f5f5',
      fontWeight: 600,
      color: '#333',
    },
    '& .MuiTableBody-root .MuiTableRow-root:hover': {
      backgroundColor: '#fafafa',
    },
  },
  // Modal consistency with app
  dialogPaper: {
    borderRadius: '12px',
    p: 0,
    boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
    border: '1px solid #e0e0e0',
  },
  dialogTitle: {
    fontWeight: 600,
    color: '#333',
    fontSize: '20px',
    borderBottom: '1px solid #e0e0e0',
    padding: '24px 24px 16px 24px',
    backgroundColor: '#fafafa',
  },
  dialogContent: {
    padding: '24px',
    '& .MuiTextField-root': {
      marginBottom: '20px',
      '& .MuiInputLabel-root': {
        color: '#666',
        fontSize: '14px',
      },
      '& .MuiOutlinedInput-root': {
        borderRadius: '8px',
        '& fieldset': {
          borderColor: '#ddd',
        },
        '&:hover fieldset': {
          borderColor: '#ee2326',
        },
        '&.Mui-focused fieldset': {
          borderColor: '#ee2326',
        },
      },
      '& .MuiInputBase-input': {
        fontSize: '14px',
        padding: '12px 16px',
      },
    },
  },
  dialogActions: {
    padding: '16px 24px 24px 24px',
    borderTop: '1px solid #e0e0e0',
    backgroundColor: '#fafafa',
    display: 'flex',
    justifyContent: 'flex-end', // default right aligned actions
    gap: 12, // consistent spacing between buttons
    alignItems: 'center',
    '& .MuiButton-root': {
      textTransform: 'none',
      fontWeight: 500,
      borderRadius: '20px',
      padding: '8px 18px',
      boxShadow: 'none',
      minWidth: 100, // ensure visual consistency
    },
    // keep outlined and contained neutral — we'll apply styles.addButton / styles.dangerButton from component
    '& .MuiButton-outlined': {
      borderColor: '#ddd',
      color: '#666',
      '&:hover': {
        borderColor: '#ee2326',
        color: '#ee2326',
      },
    },
    '& .MuiButton-contained': {
      backgroundColor: 'transparent',
      boxShadow: 'none',
      color: '#333',
      border: '1px solid #E3E3E3',
      '&:hover': {
        backgroundColor: '#f5f5f5',
      },
    },
  },
  backButton: {
    mb: 3,
    color: '#666',
    textTransform: 'none',
    fontWeight: 500,
    fontSize: '14px',
    padding: '8px 16px',
    borderRadius: '20px',
    border: '1px solid #E3E3E3',
    backgroundColor: 'transparent',
    '&:hover': {
      backgroundColor: '#f5f5f5',
      color: '#ee2326',
    },
  },
  pageHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    mb: 3,
    padding: '0 24px',
  },

  // exported helper for other components if needed
  sidebarBg: SIDEBAR_BG,
};

export default styles;
