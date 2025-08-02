import React, { useState, useEffect } from 'react';
import { Trash2, Edit, Plus, X, Upload, CheckCircle, AlertCircle } from 'lucide-react';
import { Bounce, ToastContainer, toast } from 'react-toastify';
import './ServicesDashboard.css';


const API_BASE_URL = 'https://68874237071f195ca97ff703.mockapi.io/api/v1';
const API_ENDPOINT = `${API_BASE_URL}/title`;


const api = {
  getServices: async () => {
    const response = await fetch(API_ENDPOINT);
    if (!response.ok) throw new Error('Failed to fetch services');
    return await response.json();
  },

  createService: async (service) => {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(service)
    });
    if (!response.ok) throw new Error('Failed to create service');
    return await response.json();
  },

  updateService: async (id, service) => {
    const response = await fetch(`${API_ENDPOINT}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(service)
    });
    if (!response.ok) throw new Error('Failed to update service');
    return await response.json();
  },

  deleteService: async (id) => {
    const response = await fetch(`${API_ENDPOINT}/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete service');
    return await response.json();
  }
};

// Toast Component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);
  console.log("Test");
  return (
    <div className={`toast ${type === 'success' ? 'success-toast' : 'error-toast'} show`}>
      {type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
      <span>{message}</span>
      <button onClick={onClose} className="toast-close-btn">
        <X size={16} />
      </button>
    </div>
  );
};

//  Form Modal
const ServiceModal = ({ isOpen, onClose, service, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    backgroundColor: '',
    textBackgroundColor: '',
    linkColor: ''
  });

  useEffect(() => {
    if (service) {
      setFormData(service);
    } else {

      setFormData({
        title: '',
        image: '',
        backgroundColor: '',
        textBackgroundColor: '',
        linkColor: ''
      });
    }
  }, [service]);


  const handleSubmit = () => {
    if (formData.title.trim()) {
      onSave(formData);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData({ ...formData, image: e.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">
            {service ? 'Edit Service' : 'Add Service'}
          </h2>
          <button
            onClick={onClose}
            className="close-btn"
          >
            <X size={24} />
          </button>
        </div>

        <div>
        
          <div className="form-group">
            <label className="form-label">Upload Image</label>
            <div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
                id="image-upload"
              />
              <button
                onClick={() => document.getElementById('image-upload').click()}
                className="file-upload-btn"
              >
                <Upload size={20} />
                Choose File
              </button>
            </div>
          </div>

          {/* Preview */}
          {formData.image && (
            <div className="form-group">
              <label className="form-label">Preview:</label>
              <div className="image-preview">
                <img
                  src={formData.image}
                  alt="Preview"
                  className="preview-image"
                />
              </div>
            </div>
          )}

          {/* Service Name */}
          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="form-input"
            />
          </div>

          {/* Background Color */}
          <div className="form-group">
            <label className="form-label">Background Color</label>
            <input
              type="text"
              value={formData.backgroundColor}
              onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
              className="form-input"
              placeholder="#F3F3F3"
            />
          </div>

          {/* Text Background Color */}
          <div className="form-group">
            <label className="form-label">Text Background Color</label>
            <input
              type="text"
              value={formData.textBackgroundColor}
              onChange={(e) => setFormData({ ...formData, textBackgroundColor: e.target.value })}
              className="form-input"
              placeholder="#B9FF66"
            />
          </div>

          {/* Link Color */}
          <div className="form-group">
            <label className="form-label">Link Color</label>
            <input
              type="text"
              value={formData.linkColor}
              onChange={(e) => setFormData({ ...formData, linkColor: e.target.value })}
              className="form-input"
              placeholder="#000000"
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="submit-btn"
          >
            {service ? 'Update Service' : 'Add Service'}
          </button>
        </div>
      </div>
    </div>
  );
};

const ServicesDashboard = () => {
  const [services, setServices] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    setIsLoading(true);
    try {
      const data = await api.getServices();
      setServices(data);
    } catch (error) {
      showToast('Failed to load services', 'error');
      console.error('API Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const showToast = (message, type) => {
    toast(message, {
      type,
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: 'light',
      transition: Bounce
    });
  };


  const handleAddService = () => {
    setEditingService(null);
    setIsModalOpen(true);
  };

  const handleEditService = (service) => {
    setEditingService(service);
    setIsModalOpen(true);
  };

  const handleDeleteService = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this service?');

    if (!confirmDelete) return;

    try {
      await api.deleteService(id);
      await loadServices();
      showToast('Service deleted successfully!', 'success'); 
    } catch (error) {
      showToast('Failed to delete service', 'error');
      console.error('API Error:', error);
    }
  };


  const handleSaveService = async (serviceData) => {
    try {
      if (editingService) {
        await api.updateService(editingService.id, serviceData);
        showToast('Service updated successfully!', 'success');
      } else {
        await api.createService(serviceData);
        showToast('Service added successfully!', 'success');
      }
      await loadServices();
      setIsModalOpen(false);
    } catch (error) {
      showToast('Failed to save service', 'error');
      console.error('API Error:', error);
    }
  };


  return (
    <>

      <div className="dashboard-container">
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={true} 
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />

        {/* Navigation */}
        <nav className="dashboard-navbar">
          <div className="navbar-content container">
            <div className="dashboard-title">Admin's Dashboard</div>
            <div className="nav-buttons">
              <button
                onClick={handleAddService}
                className="add-service-btn"
              >
                <Plus size={20} />
                Add Service
              </button>
            </div>
          </div>
        </nav>

        {/* Dashboard Content */}
        <div className="main-content container">
          {isLoading ? (
            <div className="loading-state">
              <p>Loading services...</p>
            </div>
          ) : (
            <div className="table-responsive">
              <div className="table-container min-width-table">
        
                <div className="table-header">
                  <div>Title</div>
                  <div>Image</div>
                  <div>Background Color</div>
                  <div>Text Bg Color</div>
                  <div>Link Color</div>
                  <div>Edit</div>
                  <div>Delete</div>
                </div>

              
                <div>
                  {services.map((service, index) => (
                    <div
                      key={service.id}
                      className={`table-row ${index % 2 === 0 ? 'even-row' : 'odd-row'}`}
                    >
                      <div style={{ fontWeight: '500', color: '#343a40' }}>
                        {service.title}
                      </div>
                      <div>
                        <img
                          src={service.image || '/api/placeholder/100/100'}
                          alt={service.title}
                          className="service-image"
                        />
                      </div>
                      <div>
                        <span className="color-text">{service.backgroundColor}</span>
                      </div>
                      <div>
                        <span className="color-text">{service.textBackgroundColor}</span>
                      </div>
                      <div>
                        <span className="color-text">{service.linkColor}</span>
                      </div>
                      <div>
                        <button
                          onClick={() => handleEditService(service)}
                          className="action-btn edit-btn"
                        >
                          <Edit size={18} />
                        </button>
                      </div>
                      <div>
                        <button
                          onClick={() => handleDeleteService(service.id)}
                          className="action-btn delete-btn"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>


        
        <ServiceModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          service={editingService}
          onSave={handleSaveService}
        />
      </div>
    </>
  );
};

export default ServicesDashboard;