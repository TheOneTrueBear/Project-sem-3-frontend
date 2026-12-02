const baseURL = "https://sem3-backend-ghgzb0d0cec4hwfx.norwayeast-01.azurewebsites.net/api/ParkingSpot";

const app = Vue.createApp({
    data() {
        return {
            parkeringspladser: []
        }
    },

    // Henter parkeringspladser når siden åbnes, og derefter hvert 5. sekund
    mounted() {
        this.getAllParkingSpots();
        setInterval(this.getAllParkingSpots, 1000);
    },

    methods: {
        // GET ALL
        async getAllParkingSpots() {
            try {
                const response = await axios.get(baseURL);

                this.parkeringspladser = response.data;

            } catch (ex) {
                alert(ex.message);
            }
        }
    },

    computed: {
        recommendedParking() {
            let best = null
            for (var p of this.parkeringspladser) {
                if (!best || p.availableSpots / p.capacity > best.availableSpots / best.capacity) {
                    best = p
                }
            }
            return best
        }
    }
})