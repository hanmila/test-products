import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useProductsStore } from "../store/useProductsStore";

interface FormValues {
  title: string;
  description: string;
  image: string;
  price: number;
}

export default function CreateProductPage() {
  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<FormValues>();

  const addProduct = useProductsStore((state) => state.addProduct);
  const navigate = useNavigate();

  const onSubmit = (data: FormValues) => {
    addProduct({
      id: Date.now(),
      title: data.title,
      description: data.description,
      image: data.image,
      price: Number(data.price),
      isLiked: false,
    });

    reset();
    navigate("/products");
  };

  return (
    <div className="form-container">
      <h2>To create product</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="form">
        <div className="input-field">
          <label>Name</label>
          <input
            {...register("title", { required: "Title is required" })}
          />
          {errors.title && <span>{errors.title.message}</span>}
        </div>

        <div className="input-field">
          <label>Description</label>
          <textarea
            {...register("description", { required: "Description is required" })}
          />
          {errors.description && <span>{errors.description.message}</span>}
        </div>

        <div className="input-field">
          <label>URL</label>
          <input
            {...register("image", { required: "Image URL is required" })}
          />
          {errors.image && <span>{errors.image.message}</span>}
        </div>

        <div className="input-field">
          <label>Price</label>
          <input
            type="number"
            step="0.01"
            {...register("price", {
              required: "Price is required",
              min: { value: 0.01, message: "Price must be greater than 0" },
            })}
          />
          {errors.price && <span>{errors.price.message}</span>}
        </div>

        <button type="submit">Create</button>
      </form>
    </div>
  );
}
