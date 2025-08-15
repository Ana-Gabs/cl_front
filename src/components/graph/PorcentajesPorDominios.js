import React from 'react';
import { Box, Typography, Card, CardContent, Grid } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const AnalisisDominios = ({ analisis }) => {
    //console.log('analisis:', analisis); // Para depuración

    if (!analisis || typeof analisis !== 'object') {
        return <Typography>No hay datos para mostrar</Typography>;
    }

    // Transformar el objeto en un array para Recharts
    const dataCdom = Object.entries(analisis).map(([key, value]) => ({
        dominio: key.trim(), // quitamos espacios por estética
        puntaje: value,
    }));

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
                Análisis de Dominios (CDOM)
            </Typography>

            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dataCdom} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <XAxis dataKey="dominio" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="puntaje" fill="#1976d2" />
                </BarChart>
            </ResponsiveContainer>
            <Grid
                container
                spacing={2}
                mt={3}
                justifyContent="center"
                alignItems="center"
            >
                {dataCdom.map(({ dominio, puntaje }, idx) => (
                    <Grid item xs={12} sm={6} md={4} key={idx}>
                        <Card variant="outlined">
                            <CardContent>
                                <Typography variant="h6" align="center">
                                    {dominio}
                                </Typography>
                                <Typography color="primary" fontWeight="bold" align="center">
                                    Puntaje: {puntaje.toFixed(2)}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

        </Box>
    );
};

export default AnalisisDominios;
