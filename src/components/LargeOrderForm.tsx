"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "../../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card"
import { Input } from "../../components/ui/input"
import { Label } from "../../components/ui/label"
import { Textarea } from "../../components/ui/textarea"
import { Alert, AlertDescription } from "../../components/ui/alert"
import {
  Loader2,
  Phone,
  MapPin,
  User,
  ShoppingCart,
  CheckCircle,
  AlertCircle,
} from "lucide-react"

interface FormData {
  name: string
  phone: string
  address: string
  orderDetails: string
}

interface FormErrors {
  name?: string
  phone?: string
  address?: string
  orderDetails?: string
}

export default function LargeOrderForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    address: "",
    orderDetails: "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) newErrors.name = "Name is required"

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required"
    } else if (!/^[+]?[0-9\s\-()]{10,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number"
    }

    if (!formData.address.trim()) newErrors.address = "Address is required"

    if (!formData.orderDetails.trim()) {
      newErrors.orderDetails = "Order details are required"
    } else if (formData.orderDetails.trim().length < 10) {
      newErrors.orderDetails =
        "Please provide more detailed order information (minimum 10 characters)"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const sendToWhatsApp = async (data: FormData): Promise<boolean> => {
    try {
      const message = `🍔 *NEW LARGE ORDER REQUEST* 🍔

👤 *Customer Details:*
• Name: ${data.name}
• Phone: ${data.phone}
• Address: ${data.address}

📋 *Order Details:*
${data.orderDetails}

---
*Submitted via website large order form*`

      const encodedMessage = encodeURIComponent(message)
      const whatsappUrl = `https://wa.me/923112588004?text=${encodedMessage}`

      await new Promise((resolve) => setTimeout(resolve, 1000))
      window.open(whatsappUrl, "_blank")

      return true
    } catch (error) {
      console.error("WhatsApp redirect failed:", error)
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const success = await sendToWhatsApp(formData)
      if (success) {
        setSubmitStatus("success")
        setFormData({ name: "", phone: "", address: "", orderDetails: "" })
      } else {
        setSubmitStatus("error")
      }
    } catch {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="py-16 px-4 ">
      <div
  className="
    container mx-auto max-w-4xl 
    bg-white rounded-2xl shadow-xl 
    p-8 md:p-12
    border border-red-500
  "
>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl text-red-700  font-extrabold mb-4">
            Large Orders & Catering
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Planning a party, office event, or need bulk orders? Fill out the
            form below and we’ll contact you directly on WhatsApp.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="shadow-2xl border-none bg-white/90 backdrop-blur-sm rounded-2xl">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl font-bold flex items-center justify-center gap-2">
                <ShoppingCart className="w-6 h-6 text-primary" />
                Bulk Order Request
              </CardTitle>
            </CardHeader>

            <CardContent className="p-6">
              {submitStatus && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6"
                >
                  {submitStatus === "success" ? (
                    <Alert className="border-green-200 bg-green-50 text-green-800 rounded-xl">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <AlertDescription>
                        Perfect! Your order details have been sent to WhatsApp.
                        We’ll respond shortly with a custom quote.
                      </AlertDescription>
                    </Alert>
                  ) : (
                    <Alert className="border-red-200 bg-red-50 text-red-800 rounded-xl">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <AlertDescription>
                        Sorry, there was an error opening WhatsApp. Please try
                        again or contact us directly at +92 345 2503136.
                      </AlertDescription>
                    </Alert>
                  )}
                </motion.div>
              )}

<form onSubmit={handleSubmit} className="space-y-6">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {/* Name */}
    <div className="space-y-2">
      <Label
        htmlFor="name"
        className="text-sm font-semibold flex items-center gap-2"
      >
        <User className="w-4 h-4 text-primary" />
        Full Name *
      </Label>
      <Input
        id="name"
        type="text"
        value={formData.name}
        onChange={(e) => handleInputChange("name", e.target.value)}
        placeholder="Enter your full name"
        className={`rounded-xl ${
          errors.name ? "border-red-500 focus:border-red-500" : "focus:border-primary"
        }`}
      />
      {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
    </div>

    {/* Phone */}
    <div className="space-y-2">
      <Label
        htmlFor="phone"
        className="text-sm font-semibold flex items-center gap-2"
      >
        <Phone className="w-4 h-4 text-primary" />
        Phone Number *
      </Label>
      <Input
        id="phone"
        type="tel"
        value={formData.phone}
        onChange={(e) => handleInputChange("phone", e.target.value)}
        placeholder="+92 300 1234567"
        className={`rounded-xl ${
          errors.phone ? "border-red-500 focus:border-red-500" : "focus:border-primary"
        }`}
      />
      {errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
    </div>

    {/* Address */}
    <div className="space-y-2 md:col-span-2">
      <Label
        htmlFor="address"
        className="text-sm font-semibold flex items-center gap-2"
      >
        <MapPin className="w-4 h-4 text-primary" />
        Delivery Address *
      </Label>
      <Input
        id="address"
        type="text"
        value={formData.address}
        onChange={(e) => handleInputChange("address", e.target.value)}
        placeholder="Enter complete delivery address"
        className={`rounded-xl ${
          errors.address ? "border-red-500 focus:border-red-500" : "focus:border-primary"
        }`}
      />
      {errors.address && <p className="text-sm text-red-600">{errors.address}</p>}
    </div>
  </div>

  {/* Order Details */}
  <div className="space-y-2">
    <Label htmlFor="orderDetails" className="text-sm font-semibold">
      Order Details *
    </Label>
    <Textarea
      id="orderDetails"
      value={formData.orderDetails}
      onChange={(e) => handleInputChange("orderDetails", e.target.value)}
      placeholder="Please provide details about your order:
- Number of people
- Preferred items (burgers, pizzas, sides, drinks)
- Event date and time
- Special requirements or dietary restrictions
- Budget range (optional)"
      rows={6}
      className={`rounded-xl resize-none ${
        errors.orderDetails ? "border-red-500 focus:border-red-500" : "focus:border-primary"
      }`}
    />
    {errors.orderDetails && (
      <p className="text-sm text-red-600">{errors.orderDetails}</p>
    )}
    <p className="text-xs text-muted-foreground">
      Minimum 10 characters required. The more details you provide, the better we can serve you!
    </p>
  </div>

  {/* ✅ Submit Button (now inside form) */}
<motion.div
  className="pt-6 flex justify-center"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  <button
    type="submit"
    disabled={isSubmitting}
    className="w-full max-w-sm py-3 px-6 text-base font-semibold rounded-lg 
      bg-green-600 hover:bg-green-700 
      text-white flex items-center justify-center gap-2
      transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
      shadow-lg shadow-green-500/50 hover:shadow-green-600/70 hover:shadow-xl"
  >
    {isSubmitting ? (
      <>
        <Loader2 className="w-5 h-5 animate-spin" />
        Opening WhatsApp...
      </>
    ) : (
      <>
        <Phone className="w-5 h-5" />
        Send Order via WhatsApp
      </>
    )}
  </button>
</motion.div>


</form>


              <div className="mt-6 p-4 bg-slate-50 rounded-xl text-center">
                <p className="text-sm text-muted-foreground">
                  <strong>Direct Contact:</strong> WhatsApp us at{" "}
                  <a
                    href="https://wa.me/923452503136"
                    className="text-primary hover:underline font-semibold"
                  >
                   +92 3112588004
                  </a>{" "}
                  for immediate assistance.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
