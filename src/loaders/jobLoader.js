const jobLoader = async ({ params }) => {
    try {
        const res = await fetch(`/api/jobs/${params.id}`);
        const data = await res.json();
        return data;
    } catch (error) {
        console.error("Error fetching job:", error);
        return null;
    }
};

export { jobLoader };
