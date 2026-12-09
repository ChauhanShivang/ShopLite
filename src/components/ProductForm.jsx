import { useState, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";

const CATEGORIES = ["Electronics", "Fashion", "Home"];
const MAX_IMAGE_SIZE = 300 * 1024; // 300 KB (localStorage has limited space)

const emptyProduct = {
  name: "",
  price: "",
  category: "",
  stock: "",
  description: "",
  image: "",
};

function isValidImage(value) {
  return value.startsWith("http") || value.startsWith("data:image/");
}

function ProductForm({
  defaultValues = emptyProduct,
  onSubmit,
  submitLabel = "Save Product",
}) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues });

  const [submitError, setSubmitError] = useState("");
  const [fileError, setFileError] = useState("");
  const fileInputRef = useRef(null);

  const image = useWatch({ control, name: "image" });

  async function submit(data) {
    setSubmitError("");
    try {
      await onSubmit(data);
    } catch (err) {
      setSubmitError(err.message);
    }
  }

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > MAX_IMAGE_SIZE) {
      setFileError("Image must be smaller than 300 KB");
      fileInputRef.current.value = "";
      return;
    }

    setFileError("");
    const reader = new FileReader();
    reader.onload = () => {
      setValue("image", reader.result, { shouldValidate: true });
    };
    reader.readAsDataURL(file);
  }

  function handleRemoveImage() {
    setValue("image", "");
    setFileError("");
    fileInputRef.current.value = "";
  }

  return (
    <form className="product-form" onSubmit={handleSubmit(submit)} noValidate>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          {...register("name", {
            required: "Name is required",
            minLength: { value: 3, message: "Name must be at least 3 characters" },
          })}
        />
        {errors.name && <p className="error">{errors.name.message}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="price">Price (₹)</label>
        <input
          id="price"
          type="number"
          step="0.01"
          {...register("price", {
            valueAsNumber: true,
            required: "Price is required",
            validate: (value) => value > 0 || "Price must be greater than 0",
          })}
        />
        {errors.price && <p className="error">{errors.price.message}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          {...register("category", { required: "Please select a category" })}
        >
          <option value="">Select category</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        {errors.category && <p className="error">{errors.category.message}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="stock">Stock</label>
        <input
          id="stock"
          type="number"
          {...register("stock", {
            valueAsNumber: true,
            required: "Stock is required",
            validate: (value) =>
              (Number.isInteger(value) && value >= 0) ||
              "Stock must be a whole number, 0 or more",
          })}
        />
        {errors.stock && <p className="error">{errors.stock.message}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows="3"
          {...register("description", {
            required: "Description is required",
            minLength: {
              value: 10,
              message: "Description must be at least 10 characters",
            },
          })}
        />
        {errors.description && (
          <p className="error">{errors.description.message}</p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="image">Image URL</label>
        <input
          id="image"
          type="text"
          placeholder="https://..."
          {...register("image", {
            required: "Image is required (paste a URL or upload a file)",
            validate: (value) =>
              isValidImage(value) || "Enter a valid image URL or upload a file",
          })}
        />
        <p className="hint">or upload a file (max 300 KB)</p>
        <input
          type="file"
          accept="image/*"
          aria-label="Upload image"
          ref={fileInputRef}
          onChange={handleFileChange}
        />
        {fileError && <p className="error">{fileError}</p>}
        {errors.image && <p className="error">{errors.image.message}</p>}

        {image && isValidImage(image) && (
          <div className="image-preview">
            <img src={image} alt="Preview" />
            <button type="button" onClick={handleRemoveImage}>
              Remove image
            </button>
          </div>
        )}
      </div>

      {submitError && <p className="error">{submitError}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default ProductForm;