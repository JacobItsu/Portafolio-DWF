import { useState } from 'react';
import { ArrowLeft, CreditCard, Lock, CheckCircle, User, MapPin, Truck, Shield } from 'lucide-react';
import Button from '../../components/common/Button';
import { useCart } from '../../context/CartContext';
import './CheckoutPage.css';

const CheckoutPage = ({ onBack, onComplete }) => {
  const { items, getCartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    // Datos personales
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Dirección
    address: '',
    city: '',
    state: '',
    zipCode: '',
    // Datos tarjeta
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });
  const [errors, setErrors] = useState({});

  const subtotal = getCartTotal();
  const shipping = subtotal > 150 ? 0 : 12.99;
  const tax = subtotal * 0.16;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    // Formatear número de tarjeta
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
    }

    // Formatear fecha de expiración
    if (name === 'expiry') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
      if (formattedValue.length > 2) {
        formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2);
      }
    }

    // Formatear CVV
    if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
    }

    setFormData(prev => ({ ...prev, [name]: formattedValue }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep = (stepNumber) => {
    const newErrors = {};

    if (stepNumber === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = 'Requerido';
      if (!formData.lastName.trim()) newErrors.lastName = 'Requerido';
      if (!formData.email.trim()) newErrors.email = 'Requerido';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido';
      if (!formData.phone.trim()) newErrors.phone = 'Requerido';
    }

    if (stepNumber === 2) {
      if (!formData.address.trim()) newErrors.address = 'Requerido';
      if (!formData.city.trim()) newErrors.city = 'Requerido';
      if (!formData.state.trim()) newErrors.state = 'Requerido';
      if (!formData.zipCode.trim()) newErrors.zipCode = 'Requerido';
    }

    if (stepNumber === 3) {
      if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Requerido';
      else if (formData.cardNumber.replace(/\s/g, '').length < 16) newErrors.cardNumber = 'Número inválido';
      if (!formData.cardName.trim()) newErrors.cardName = 'Requerido';
      if (!formData.expiry.trim()) newErrors.expiry = 'Requerido';
      else if (formData.expiry.length < 5) newErrors.expiry = 'Fecha inválida';
      if (!formData.cvv.trim()) newErrors.cvv = 'Requerido';
      else if (formData.cvv.length < 3) newErrors.cvv = 'CVV inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      if (step < 3) {
        setStep(step + 1);
      } else {
        processPayment();
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const processPayment = async () => {
    setIsProcessing(true);
    // Simular procesamiento de pago
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsProcessing(false);
    clearCart();
    onComplete();
  };

  if (items.length === 0) {
    return (
      <div className="checkout">
        <div className="checkout__container">
          <div className="checkout__form-section" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <CheckCircle size={64} style={{ color: '#22c55e', marginBottom: '1rem' }} />
            <h2 style={{ fontFamily: 'Orbitron', fontSize: '1.5rem', marginBottom: '1rem' }}>¡Tu pedido fue procesado!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Recibirás un correo electrónico con los detalles de tu compra.
            </p>
            <Button variant="primary" size="lg" onClick={onBack}>
              Volver al Inicio
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div className="checkout__container">
        <div className="checkout__header">
          <button className="checkout__back-btn" onClick={onBack}>
            <ArrowLeft size={20} />
          </button>
          <h1 className="checkout__title">Checkout</h1>
        </div>

        <div className="checkout__progress">
          <div className={`checkout__step ${step >= 1 ? (step > 1 ? 'checkout__step--completed' : 'checkout__step--active') : ''}`}>
            <div className="checkout__step-number">{step > 1 ? <CheckCircle size={16} /> : '1'}</div>
            <span className="checkout__step-label">Datos Personales</span>
          </div>
          <div className="checkout__step-divider" />
          <div className={`checkout__step ${step >= 2 ? (step > 2 ? 'checkout__step--completed' : 'checkout__step--active') : ''}`}>
            <div className="checkout__step-number">{step > 2 ? <CheckCircle size={16} /> : '2'}</div>
            <span className="checkout__step-label">Dirección</span>
          </div>
          <div className="checkout__step-divider" />
          <div className={`checkout__step ${step >= 3 ? 'checkout__step--active' : ''}`}>
            <div className="checkout__step-number">3</div>
            <span className="checkout__step-label">Pago</span>
          </div>
        </div>

        <div className="checkout__content">
          <div className="checkout__form-section">
            {step === 1 && (
              <>
                <h3 className="checkout__form-title">
                  <User size={20} className="checkout__form-icon" />
                  Datos Personales
                </h3>
                <div className="checkout__form-grid">
                  <div className="checkout__form-group">
                    <label className="checkout__label">Nombre *</label>
                    <input
                      type="text"
                      name="firstName"
                      className={`checkout__input ${errors.firstName ? 'checkout__input--error' : ''}`}
                      placeholder="Tu nombre"
                      value={formData.firstName}
                      onChange={handleInputChange}
                    />
                    {errors.firstName && <span className="checkout__error">{errors.firstName}</span>}
                  </div>
                  <div className="checkout__form-group">
                    <label className="checkout__label">Apellido *</label>
                    <input
                      type="text"
                      name="lastName"
                      className={`checkout__input ${errors.lastName ? 'checkout__input--error' : ''}`}
                      placeholder="Tu apellido"
                      value={formData.lastName}
                      onChange={handleInputChange}
                    />
                    {errors.lastName && <span className="checkout__error">{errors.lastName}</span>}
                  </div>
                  <div className="checkout__form-group checkout__form-group--full">
                    <label className="checkout__label">Email *</label>
                    <input
                      type="email"
                      name="email"
                      className={`checkout__input ${errors.email ? 'checkout__input--error' : ''}`}
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                    {errors.email && <span className="checkout__error">{errors.email}</span>}
                  </div>
                  <div className="checkout__form-group checkout__form-group--full">
                    <label className="checkout__label">Teléfono *</label>
                    <input
                      type="tel"
                      name="phone"
                      className={`checkout__input ${errors.phone ? 'checkout__input--error' : ''}`}
                      placeholder="+52 123 456 7890"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                    {errors.phone && <span className="checkout__error">{errors.phone}</span>}
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h3 className="checkout__form-title">
                  <MapPin size={20} className="checkout__form-icon" />
                  Dirección de Envío
                </h3>
                <div className="checkout__form-grid">
                  <div className="checkout__form-group checkout__form-group--full">
                    <label className="checkout__label">Dirección *</label>
                    <input
                      type="text"
                      name="address"
                      className={`checkout__input ${errors.address ? 'checkout__input--error' : ''}`}
                      placeholder="Calle, número, colonia"
                      value={formData.address}
                      onChange={handleInputChange}
                    />
                    {errors.address && <span className="checkout__error">{errors.address}</span>}
                  </div>
                  <div className="checkout__form-group">
                    <label className="checkout__label">Ciudad *</label>
                    <input
                      type="text"
                      name="city"
                      className={`checkout__input ${errors.city ? 'checkout__input--error' : ''}`}
                      placeholder="Ciudad"
                      value={formData.city}
                      onChange={handleInputChange}
                    />
                    {errors.city && <span className="checkout__error">{errors.city}</span>}
                  </div>
                  <div className="checkout__form-group">
                    <label className="checkout__label">Estado *</label>
                    <input
                      type="text"
                      name="state"
                      className={`checkout__input ${errors.state ? 'checkout__input--error' : ''}`}
                      placeholder="Estado"
                      value={formData.state}
                      onChange={handleInputChange}
                    />
                    {errors.state && <span className="checkout__error">{errors.state}</span>}
                  </div>
                  <div className="checkout__form-group checkout__form-group--full">
                    <label className="checkout__label">Código Postal *</label>
                    <input
                      type="text"
                      name="zipCode"
                      className={`checkout__input ${errors.zipCode ? 'checkout__input--error' : ''}`}
                      placeholder="12345"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                    />
                    {errors.zipCode && <span className="checkout__error">{errors.zipCode}</span>}
                  </div>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h3 className="checkout__form-title">
                  <CreditCard size={20} className="checkout__form-icon" />
                  Datos de Pago
                </h3>
                <div className="checkout__form-grid">
                  <div className="checkout__form-group checkout__form-group--full">
                    <label className="checkout__label">Número de Tarjeta *</label>
                    <input
                      type="text"
                      name="cardNumber"
                      className={`checkout__input ${errors.cardNumber ? 'checkout__input--error' : ''}`}
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                    />
                    <div className="checkout__card-icons">
                      <div className="checkout__card-icon">VISA</div>
                      <div className="checkout__card-icon">MC</div>
                      <div className="checkout__card-icon">AMEX</div>
                    </div>
                    {errors.cardNumber && <span className="checkout__error">{errors.cardNumber}</span>}
                  </div>
                  <div className="checkout__form-group checkout__form-group--full">
                    <label className="checkout__label">Nombre en la Tarjeta *</label>
                    <input
                      type="text"
                      name="cardName"
                      className={`checkout__input ${errors.cardName ? 'checkout__input--error' : ''}`}
                      placeholder="Nombre como aparece en la tarjeta"
                      value={formData.cardName}
                      onChange={handleInputChange}
                    />
                    {errors.cardName && <span className="checkout__error">{errors.cardName}</span>}
                  </div>
                  <div className="checkout__form-group">
                    <label className="checkout__label">Fecha de Expiración *</label>
                    <input
                      type="text"
                      name="expiry"
                      className={`checkout__input ${errors.expiry ? 'checkout__input--error' : ''}`}
                      placeholder="MM/YY"
                      value={formData.expiry}
                      onChange={handleInputChange}
                    />
                    {errors.expiry && <span className="checkout__error">{errors.expiry}</span>}
                  </div>
                  <div className="checkout__form-group">
                    <label className="checkout__label">CVV *</label>
                    <input
                      type="text"
                      name="cvv"
                      className={`checkout__input ${errors.cvv ? 'checkout__input--error' : ''}`}
                      placeholder="123"
                      value={formData.cvv}
                      onChange={handleInputChange}
                    />
                    {errors.cvv && <span className="checkout__error">{errors.cvv}</span>}
                  </div>
                </div>
              </>
            )}

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              {step > 1 && (
                <Button variant="secondary" size="lg" onClick={handleBack}>
                  Atrás
                </Button>
              )}
              <Button 
                variant="primary" 
                size="lg" 
                onClick={handleNext}
                disabled={isProcessing}
                style={{ flex: 1 }}
              >
                {isProcessing ? 'Procesando...' : step === 3 ? `Pagar $${total.toFixed(2)}` : 'Continuar'}
              </Button>
            </div>
          </div>

          <div className="checkout__summary">
            <h3 className="checkout__summary-title">Resumen del Pedido</h3>
            
            <div className="checkout__summary-items">
              {items.map(item => (
                <div key={item.id} className="checkout__summary-item">
                  <img src={item.images?.[0] || item.image} alt={item.name} className="checkout__summary-item-image" />
                  <div className="checkout__summary-item-info">
                    <h4 className="checkout__summary-item-name">{item.name}</h4>
                    <span className="checkout__summary-item-qty">Cant: {item.quantity}</span>
                  </div>
                  <span className="checkout__summary-item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="checkout__summary-totals">
              <div className="checkout__summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="checkout__summary-row">
                <span>Envío</span>
                <span>{shipping === 0 ? '¡Gratis!' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="checkout__summary-row">
                <span>IVA (16%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="checkout__summary-row checkout__summary-row--total">
                <span>Total</span>
                <span className="checkout__summary-total-price">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="checkout__secure-badge">
              <Lock size={16} />
              <span>Pago 100% seguro y encriptado</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
