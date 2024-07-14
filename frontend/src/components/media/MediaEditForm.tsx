import MediaForm from "./MediaForm";

export default function MediaEditForm({ initialData }) {
    await axios.get('/api/media/'+initialData.id).then((res) => res.data)
    return (<MediaForm mode="edit" initialData={initialData} />);
}