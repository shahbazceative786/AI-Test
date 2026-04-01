'use client';

import { useState } from 'react';
import { Box, Container, Typography, Chip } from '@mui/material';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import { models } from '@/data';
import { MarketplaceProvider, useMarketplace } from '@/contexts';
import { SearchBar } from '@/components/common';
import { FilterBar, ModelGrid, ModelDetailModal, CompareDrawer, Pagination } from '@/components/marketplace';
import { AIModel } from '@/types';

function MarketplaceContent() {
  const {
    filteredModels,
    selectedModels,
    currentPage,
    itemsPerPage,
    setPage,
    addToCompare,
    removeFromCompare,
    setSearch,
  } = useMarketplace();

  const [detailModel, setDetailModel] = useState<AIModel | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);

  const totalPages = Math.ceil(filteredModels.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedModels = filteredModels.slice(startIndex, startIndex + itemsPerPage);

  const handleModelClick = (model: AIModel) => {
    setDetailModel(model);
  };

  const handleCompareClick = (model: AIModel) => {
    if (selectedModels.find((m) => m.id === model.id)) {
      removeFromCompare(model.id);
    } else {
      addToCompare(model);
    }
  };

  const handleTryModel = () => {
    if (detailModel) {
      window.location.href = `/dashboard?model=${detailModel.id}`;
    }
    setDetailModel(null);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          AI Model Marketplace
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Browse, compare, and choose the perfect AI model for your needs
        </Typography>
      </Box>

      {/* Search and Compare Bar */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <Box sx={{ flex: 1 }}>
          <SearchBar
            placeholder="Search models by name, lab, or features..."
            onSearch={setSearch}
          />
        </Box>
        {selectedModels.length > 0 && (
          <Chip
            icon={<CompareArrowsIcon />}
            label={`Compare (${selectedModels.length})`}
            color="primary"
            onClick={() => setCompareOpen(true)}
            sx={{ fontWeight: 600 }}
          />
        )}
      </Box>

      {/* Filters */}
      <FilterBar />

      {/* Results Count */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Showing {paginatedModels.length} of {filteredModels.length} models
        </Typography>
      </Box>

      {/* Model Grid */}
      <ModelGrid
        models={paginatedModels}
        onModelClick={handleModelClick}
        onCompare={handleCompareClick}
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredModels.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setPage}
        />
      )}

      {/* Model Detail Modal */}
      <ModelDetailModal
        model={detailModel}
        open={!!detailModel}
        onClose={() => setDetailModel(null)}
        onTry={handleTryModel}
        onCompare={() => {
          if (detailModel) {
            handleCompareClick(detailModel);
          }
        }}
      />

      {/* Compare Drawer */}
      <CompareDrawer
        models={selectedModels}
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        onRemove={removeFromCompare}
      />
    </Container>
  );
}

export default function MarketplacePage() {
  return (
    <MarketplaceProvider>
      <MarketplaceContent />
    </MarketplaceProvider>
  );
}